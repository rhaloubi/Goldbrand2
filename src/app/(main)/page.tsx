import React from 'react'
import Hero from "../../components/home/hero"
import Newproduct from "../../components/home/product"
import Mark from "../../components/home/mark"
import Suhero from '~/components/home/suhero'
import Tshirts from '~/components/home/t-shirt'
import Swim from '~/components/home/swim'

export default function Home() {
  return (
    <>
    <Hero />
    <Newproduct />
    <Mark />
    <Tshirts />
    <Suhero />
    <Swim />
    </>
    
  )
}
