import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "NIRF",
  description:
    "NIRF (National Institutional Ranking Framework) data and reports submitted by K.S.R.M. College of Engineering, Kadapa.",
  path: "/nirf",
})

export default function RouteLayout({ children }: { children: React.ReactNode }) {
  return children
}
