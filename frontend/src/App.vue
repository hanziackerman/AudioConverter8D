<script setup>
import VideoConverter from './components/VideoConverter.vue'
</script>

<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
    <div class="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-8 px-4 shadow-lg">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl font-bold text-center mb-2">YouTube to 8D Audio Converter</h1>
        <p class="text-lg text-center text-indigo-100">Transform your favorite YouTube videos into immersive 8D audio experiences</p>
      </div>
    </div>
    <div class="container mx-auto py-8">
      <VideoConverter />
    </div>
  </div>
</template>

<style>
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply antialiased;
}
</style>
