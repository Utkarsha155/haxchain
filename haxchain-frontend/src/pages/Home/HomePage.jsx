import React from 'react'
import HeroSection from './HeroSection'
import Features from './Features'
import WhyChooseUs from './WhyChooseUs'
import WorkflowSection from './WorkflowSection'
import Contact from './Contact'

const HomePage = () => {
  return (
    <>
      <section id="home"><HeroSection /></section>
      <section id="features"><Features /></section>
      <section id="why"><WhyChooseUs /></section>
      <section id="workflow"><WorkflowSection /></section>
      <section id="contact"><Contact /></section>
    </>
  )
}

export default HomePage
