<script setup>

import {ref} from "vue";

const open = ref(false)
const canClose = ref(false)

import { motion, AnimatePresence, LayoutGroup } from 'motion-v'
import { useRouter, useRoute } from 'vue-router'
import { Video, ArrowUp, Plus, AudioLines, Camera, SmilePlus, Locate, DollarSign, X } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()

const close = () => {
  if (!canClose.value) {
    return
  }
  open.value = false
}

const isRecording = ref(false)
const player = {
  ws:false
}

const darkmode = ref(false)


const openMenu = () => {
  open.value = true
}

</script>

<template>

  <motion.div
      :style="{backgroundColor: darkmode ? '#f6f6f8' : '#000000'}"
      layoutRoot
      :initial="{ opacity: 0 }"
      :animate="{ opacity: 1 }"
      :transition="{ duration: 0.18 }"
      @click="close"
      style=" width: 100%; height: 100%"
  >

    <motion.div
        class="settings-app-header-back"
        style="top: 4.5vh; z-index: 40;"
        :class="{ 'settings-app-header-back-darkmode': darkmode }"
        :whileHover="{ scale: 1.05 }"
        :whileTap="{ scale: 0.96 }"
        @click.stop="router.back()"
    >
      <X size="16" />
    </motion.div>

    <motion.div layoutRoot :initial="false" v-show="!isRecording && !player.ws">
      <LayoutGroup :id="`lg-${route.fullPath}`">
        <motion.div
            :layoutId="'fab-message-open'"
            id="messages-bottom-left"
            @mouseenter="canClose = false"
            @mouseleave="canClose = true"
            :class="[open ? 'messages-bottom-left-box' : ['settings-app-header-back', 'messages-bottom-left'], { 'settings-app-header-back-darkmode': darkmode }]"
            :initial="false"
            :style="{ originX: 1, originY: 0.5 }"
            :transition="{ type: 'spring', stiffness: 320, damping: 28 }"
            :aria-expanded="open ? 'true' : 'false'"
            :whileHover="{ scale: !open ? 1.05 : 1.0 }"
            :whileTap="{ scale: 0.96 }"
            role="button"
            aria-haspopup="menu"
            @click="!open && openMenu()"
        >
          <!-- Plus-Icon (verschwindet sauber) -->
          <AnimatePresence :initial="false" mode="popLayout">
            <motion.div
                v-if="!open"
                key="plus"
                class="center"
                style="display: flex; align-items: center; justify-content: center"
                :initial="{ opacity: 1, scale: 1 }"
                :animate="{ opacity: 1, scale: 1 }"
                :exit="{ opacity: 0, scale: 0.85 }"
                :transition="{ duration: 0.12 }"
            >
              <Plus size="15" />
            </motion.div>
          </AnimatePresence>

          <!-- Menü-Inhalt -->
          <AnimatePresence :initial="false" mode="popLayout">
            <motion.div
                v-if="open"
                key="content"
                :initial="{ opacity: 0, y: -6 }"
                :animate="{ opacity: 1, y: 0 }"
                :exit="{ opacity: 0, y: -6 }"
                :transition="{ duration: 0.18, delay: 0.04 }"
                @click.stop
                :style="{ pointerEvents: open ? 'auto' : 'none' }"
                @mouseenter="canClose = false"
                @mouseleave="canClose = true"
            >
              <motion.div
                  class="messages-bottom-left-section"
                  :initial="{ opacity: 0, y: -8 }"
                  :animate="{ opacity: 1, y: 0, transition: { duration: 0.22, delay: 0.05 } }"
                  :exit="{ opacity: 0, y: -8 }"
              >
                <div class="messages-bottom-left-section-icon" >
                  <Camera size="18" />
                </div>
                <div class="messages-bottom-left-section-text"  :style="{ color: darkmode ? '#efeded' : '#1c1c1e' }">
                  Camera
                </div>
              </motion.div>

              <motion.div
                  class="messages-bottom-left-section"
                  :initial="{ opacity: 0, y: -8 }"
                  :animate="{ opacity: 1, y: 0, transition: { duration: 0.22, delay: 0.1 } }"
                  :exit="{ opacity: 0, y: -8 }"
              >
                <div class="messages-bottom-left-section-icon" >
                  <SmilePlus size="18" />
                </div>
                <div class="messages-bottom-left-section-text" :style="{ color: darkmode ? '#efeded' : '#1c1c1e' }">Emojis</div>
              </motion.div>
              <motion.div
                  class="messages-bottom-left-section"
                  :initial="{ opacity: 0, y: -8 }"
                  :animate="{ opacity: 1, y: 0, transition: { duration: 0.22, delay: 0.15 } }"
                  :exit="{ opacity: 0, y: -8 }"
              >
                <div class="messages-bottom-left-section-icon">
                  <Locate size="18" />
                </div>
                <div class="messages-bottom-left-section-text" :style="{ color: darkmode ? '#efeded' : '#1c1c1e' }">Location</div>
              </motion.div>
              <motion.div
                  class="messages-bottom-left-section"
                  :initial="{ opacity: 0, y: -8 }"
                  :animate="{ opacity: 1, y: 0, transition: { duration: 0.22, delay: 0.2 } }"
                  :exit="{ opacity: 0, y: -8 }"
              >
                <div class="messages-bottom-left-section-icon">
                  <DollarSign size="18" />
                </div>
                <div class="messages-bottom-left-section-text" :style="{ color: darkmode ? '#efeded' : '#1c1c1e' }">
                  Send Money
                </div>
              </motion.div>
              <motion.div
                  class="messages-bottom-left-section"
                  :initial="{ opacity: 0, y: -8 }"
                  :animate="{ opacity: 1, y: 0, transition: { duration: 0.22, delay: 0.25 } }"
                  :exit="{ opacity: 0, y: -8 }"
                  style="padding-bottom: 2vh"
              >
                <div class="messages-bottom-left-section-icon">
                  <AudioLines size="18" />
                </div>
                <div class="messages-bottom-left-section-text" :style="{ color: darkmode ? '#efeded' : '#1c1c1e' }">Audio</div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </motion.div>

  </motion.div>

</template>

<style scoped>

.settings-app-header-back {
  font-size: 1.2vh;
  position: absolute;
  left: 1.5vh;
  color: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(1px);
  outline: none;
  background: rgba(255, 255, 255, 0.7);
  font-weight: normal;
  cursor: pointer;
  width: 2.5vh;
  border: 1px solid #ffffff;
  height: 2.5vh;
  border-radius: 50%;
}

.messages-bottom-left {
  top: 92.5%;
  z-index: 39;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid #ffffff;
  backdrop-filter: blur(1px);
  transform-origin: 100% 50%; /* rechter Rand als Anker */
  overflow: hidden;
  will-change: transform, opacity; /* flüssiger */
  transition: none;
}
.messages-bottom-left-box {
  background: rgba(255, 255, 255, 0.7);
  border-radius: 1.5vh;
  backdrop-filter: blur(1px);
  height: auto;
  min-width: 14vh;
  width: auto;
  position: absolute;
  border: 1px solid #ffffff;
  left: 2vh;
  bottom: 2vh;
  z-index: 50;
}


.messages-bottom-left-section {
  display: flex;
  align-items: center;
  width: 100%;
  height: auto;
  padding: 2vh 2vh 0vh;
}
.messages-bottom-left-section-icon {
  font-size: 1.5vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.messages-bottom-left-section-text {
  padding-left: 1.5vh;
  font-family: SF-Pro-Light;
  color: #1c1c1e;
  font-size: 1.3vh;
}

</style>