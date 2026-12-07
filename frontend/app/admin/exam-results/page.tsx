import { Metadata } from "next"
import ExamResultsManager from "@/components/admin/ExamResultsManager"

export const metadata: Metadata = {
  title: "Exam Results | K.S.R.M. College of Engineering",
}

export default function ExamResultsAdminPage() {
  return <ExamResultsManager />
}
