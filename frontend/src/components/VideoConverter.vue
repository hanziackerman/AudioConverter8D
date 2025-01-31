<template>
  <div class="max-w-4xl mx-auto p-6">
    <div class="bg-white rounded-lg shadow-lg p-6">
      <div class="space-y-6">
        <!-- Input URL -->
        <div>
          <label for="videoUrl" class="block text-sm font-medium text-gray-700">YouTube Video URL</label>
          <input
            type="text"
            id="videoUrl"
            v-model="videoUrl"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="https://www.youtube.com/watch?v=..."
          />
        </div>

        <!-- Filename Input -->
        <div>
          <label for="fileName" class="block text-sm font-medium text-gray-700">File Name (optional)</label>
          <input
            type="text"
            id="fileName"
            v-model="fileName"
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Enter your desired file name"
          />
        </div>

        <!-- Convert Button -->
        <button
          @click="convertVideo"
          :disabled="isConverting || !videoUrl"
          class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          <span v-if="!isConverting">Convert to 8D Audio</span>
          <span v-else>Converting...</span>
        </button>

        <!-- Status Messages -->
        <div v-if="status" :class="{'text-green-600': !error, 'text-red-600': error}" class="mt-4 text-center">
          {{ status }}
        </div>

        <!-- Instructions -->
        <div class="mt-6 text-sm text-gray-600">
          <p class="font-medium mb-2">💡 Tips for best 8D experience:</p>
          <ul class="list-disc pl-5 space-y-1">
            <li>Use headphones for the full 8D effect</li>
            <li>Keep volume at a moderate level</li>
            <li>The audio will rotate around your head</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const videoUrl = ref('')
const fileName = ref('')
const isConverting = ref(false)
const status = ref('')
const error = ref(false)

const convertVideo = async () => {
  if (!videoUrl.value) return

  isConverting.value = true
  error.value = false
  status.value = 'Starting conversion to 8D audio...'

  try {
    const response = await axios({
      method: 'post',
      url: 'http://localhost:3000/api/video/process',
      data: { 
        videoUrl: videoUrl.value,
        fileName: fileName.value
      },
      responseType: 'blob'
    })

    // Create download link
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    const downloadName = fileName.value ? `${fileName.value}_8d.mp3` : 'audio_8d.mp3'
    link.setAttribute('download', downloadName)
    document.body.appendChild(link)
    link.click()
    link.remove()

    status.value = '8D conversion completed! Download started.'
    videoUrl.value = ''
    fileName.value = ''
  } catch (err) {
    error.value = true
    status.value = 'Error during conversion. Please try again.'
    console.error('Conversion error:', err)
  } finally {
    isConverting.value = false
  }
}
</script> 