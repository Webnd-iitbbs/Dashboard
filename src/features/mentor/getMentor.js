import "server-only";
import { prisma } from "@/lib/prisma";
import { formatDateTimeIST } from "@/lib/date";

export async function getMentorMentees(mentorId) {
  const links = await prisma.mentorStudent.findMany({
    where: {
      mentorId,
      isActive: true,
      student: {
        isActive: true,
        role: "MEMBER",
      },
    },
    select: {
      student: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          xp: true,
          assignedTasks: {
            select: {
              status: true,
            },
          },
        },
      },
    },
    orderBy: {
      student: {
        name: "asc",
      },
    },
  });

  return links.map(({ student }) => ({
    id: student.id,
    name: student.name,
    email: student.email,
    image: student.image,
    xp: student.xp,
    completedTasks: student.assignedTasks.filter(
      (task) => task.status === "COMPLETED"
    ).length,
    pendingTasks: student.assignedTasks.filter(
      (task) => task.status === "PENDING" || task.status === "REJECTED"
    ).length,
  }));
}

export async function getMentorTasks(mentorId) {
  const assignments = await prisma.taskAssignment.findMany({
    where: {
      OR: [
        {
          task: {
            creatorId: mentorId,
          },
        },
        {
          student: {
            isActive: true,
            role: "MEMBER",
            studentLinks: {
              some: {
                mentorId,
                isActive: true,
              },
            },
          },
        },
      ],
    },
    select: {
      id: true,
      status: true,
      submittedAt: true,
      student: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
      task: {
        select: {
          id: true,
          creatorId: true,
          title: true,
          techStack: true,
          deadline: true,
          xpReward: true,
          assignments: {
            select: {
              submission: {
                select: { id: true },
              },
            },
          },
        },
      },
    },
    orderBy: {
      assignedAt: "desc",
    },
  });

  return assignments.map((a) => ({
    id: a.id,
    taskId: a.task.id,
    menteeId: a.student.id,
    mentee: a.student.name,
    menteeImage: a.student.image,
    title: a.task.title,
    topic: a.task.techStack || "-",
    xpReward: a.task.xpReward,
    status: a.status,
    deadline: a.task.deadline ? formatDateTimeIST(a.task.deadline) : "-",
    submittedAt: a.submittedAt ? formatDateTimeIST(a.submittedAt) : "-",
    canDelete:
      a.task.creatorId === mentorId &&
      !a.task.assignments.some((item) => item.submission !== null),
  }));
}

export async function getMentorSubmissions(mentorId) {
  const assignments = await prisma.taskAssignment.findMany({
    where: {
      submission: {
        isNot: null,
      },
      student: {
        isActive: true,
        role: "MEMBER",
        studentLinks: {
          some: {
            mentorId,
            isActive: true,
          },
        },
      },
    },
    select: {
      id: true,
      status: true,
      submittedAt: true,
      reviewedAt: true,
      student: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
      task: {
        select: {
          id: true,
          title: true,
          deadline: true,
          xpReward: true,
        },
      },
      submission: {
        select: {
          id: true,
          githubUrl: true,
          deployedLink: true,
          message: true,
          feedback: true,
          score: true,
        },
      },
    },
    orderBy: {
      submittedAt: "desc",
    },
  });

  return assignments.map((a) => {
    const overdue = Boolean(
      a.submittedAt &&
        a.task.deadline &&
        a.submittedAt.getTime() > a.task.deadline.getTime()
    );

    return {
      id: a.submission.id,
      assignmentId: a.id,
      status: a.status,
      menteeId: a.student.id,
      mentee: a.student.name,
      menteeImage: a.student.image,
      task: a.task.title,
      xpReward: a.task.xpReward,
      submittedAt: formatDateTimeIST(a.submittedAt),
      deadline: formatDateTimeIST(a.task.deadline),
      reviewedAt: a.reviewedAt ? formatDateTimeIST(a.reviewedAt) : null,
      overdue,
      github: a.submission.githubUrl,
      live: a.submission.deployedLink || "",
      notes: a.submission.message || "",
      feedback: a.submission.feedback || "",
      score: a.submission.score ?? null,
    };
  });
}

export async function getMentorDashboardData(mentorId) {
  const nowMs = Date.now();
  const [mentees, pendingReviewsCount, taskAssignments] = await Promise.all([
    getMentorMentees(mentorId),
    prisma.taskAssignment.count({
      where: {
        status: { in: ["SUBMITTED", "UNDER_REVIEW"] },
        submission: { isNot: null },
        student: {
          isActive: true,
          role: "MEMBER",
          studentLinks: {
            some: {
              mentorId,
              isActive: true,
            },
          },
        },
      },
    }),
    prisma.taskAssignment.findMany({
      where: {
        OR: [
          {
            task: {
              creatorId: mentorId,
            },
          },
          {
            student: {
              isActive: true,
              role: "MEMBER",
              studentLinks: {
                some: {
                  mentorId,
                  isActive: true,
                },
              },
            },
          },
        ],
      },
      select: {
        id: true,
        status: true,
        student: {
          select: {
            id: true,
            name: true,
          },
        },
        task: {
          select: {
            id: true,
            title: true,
            deadline: true,
          },
        },
      },
      orderBy: {
        task: {
          deadline: "asc",
        },
      },
    }),
  ]);

  const openAssignments = taskAssignments.filter(
    (a) => a.status !== "COMPLETED"
  );

  const upcomingDeadlines = openAssignments
    .filter((a) => a.task.deadline && a.task.deadline.getTime() >= nowMs)
    .slice(0, 3)
    .map((a) => ({
      id: a.id,
      title: a.task.title,
      menteeId: a.student.id,
      mentee: a.student.name,
      status: a.status,
      deadlineLabel: formatDateTimeIST(a.task.deadline),
    }));

  const sortedByXp = [...mentees].sort(
    (a, b) => b.xp - a.xp || a.name.localeCompare(b.name)
  );
  const topMentee = sortedByXp[0]
    ? {
        id: sortedByXp[0].id,
        name: sortedByXp[0].name,
        email: sortedByXp[0].email,
        image: sortedByXp[0].image,
        xp: sortedByXp[0].xp,
      }
    : null;

  return {
    activeMenteesCount: mentees.length,
    pendingReviewsCount,
    openTasksCount: openAssignments.length,
    totalTasksCount: taskAssignments.length,
    topMentee,
    upcomingDeadlines,
  };
}
