-- CreateIndex
CREATE INDEX "Task_creatorId_idx" ON "Task"("creatorId");

-- CreateIndex
CREATE INDEX "TaskAssignment_studentId_idx" ON "TaskAssignment"("studentId");

-- CreateIndex
CREATE INDEX "MentorStudent_studentId_idx" ON "MentorStudent"("studentId");

-- CreateIndex (partial unique index)
CREATE UNIQUE INDEX "MentorStudent_studentId_active_key" ON "MentorStudent"("studentId") WHERE "isActive" = true;
