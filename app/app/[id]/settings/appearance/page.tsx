"use client"
import { useRouter, useParams } from "next/navigation"
import { useEffect } from "react"

export default function Redirect() {
  const router = useRouter()
  const params = useParams()
  useEffect(() => {
    router.replace(`/app/${params.id}/settings`)
  }, [params.id, router])
  return null
}
