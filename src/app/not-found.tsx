import React from 'react'
import Notfond from '~/components/Notfond'
import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: "Not Found",
  description: "The page you are looking for does not exist.",
}


export default function NotFond()  {
  return (
   <Notfond />
 )
}
