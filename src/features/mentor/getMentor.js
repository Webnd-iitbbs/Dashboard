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
          image: true,
          xp: true,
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
    image: student.image,
    xp: student.xp,
  }));
}

export async function getMentorTasks(mentorId) {
  const assignments = await prisma.taskAssignment.findMany({
    where: {
      task: {
        creatorId: mentorId,
      },
    },
    select: {
      id: true,
      status: true,
      submittedAt: true,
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
    title: a.task.title,
    topic: a.task.techStack || "-",
    xpReward: a.task.xpReward,
    status: a.status,
    deadline: a.task.deadline ? formatDateTimeIST(a.task.deadline) : "-",
    submittedAt: a.submittedAt ? formatDateTimeIST(a.submittedAt) : "-",
    canDelete: !a.task.assignments.some((item) => item.submission !== null),
  }));
}

export async function getMentorSubmissions(mentorId) {
  const assignments = await prisma.taskAssignment.findMany({
    where: {
      submission: {
        isNot: null,
      },
      task: {
        creatorId: mentorId,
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
