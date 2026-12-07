<template>
  <DefaultLayout>
    <TeamHeroStage />
    <AboutTeamSection />
    <PortfolioSection />
    <ContactSection />
  </DefaultLayout>
</template>

<script setup>
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import TeamHeroStage from '@/components/team/TeamHeroStage.vue'
import AboutTeamSection from '@/components/team/AboutTeamSection.vue'
import PortfolioSection from '@/components/portfolio/PortfolioSection.vue'
import ContactSection from '@/components/contact/ContactSection.vue'
</script>
