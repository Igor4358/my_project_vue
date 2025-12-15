<script>
import { defineComponent, ref } from 'vue'
import Modal from '@/components/Modal.vue'
import Logo from '@/assets/Logo.svg'
import Frame1 from '@/assets/Frame1.svg'
import Illustration from '@/assets/Illustration.svg'
import Community from '@/assets/Community.svg'
import Unlock from '@/assets/Unlock.svg'
import Footer from '@/assets/Footer.svg'
export default defineComponent({
  components: {
    Modal,
    Logo,
    Frame1,
    Illustration,
    Community,
    Unlock,
    // eslint-disable-next-line vue/no-reserved-component-names
    Footer,
  },
  props: {},
  setup() {
    const text = ref('')
    const isOpenModal = ref(false)

    const openModal = () => {
      isOpenModal.value = true
    }

    return {
      text,
      isOpenModal,
      openModal,
    }
  },
})
</script>

<template>
  <div class="page">
    <div class="page__header">
      <div class="logo-container">
        <Logo class="logo" />
      </div>
      <div class="header-content">
        <div class="frame-container">
          <Frame1 class="frame text-lower" />
          <button class="request-btn-overlay" @click="openModal" style="left: -8px; bottom: -2px">
            Оставить заявку
          </button>
        </div>

        <Illustration class="illustration" />
      </div>
    </div>

    <div class="page__content page__content--community">
      <Community />
    </div>

    <div class="page__content page__content--unlock">
      <Unlock />
    </div>

    <div class="page__footer">
      <Footer class="page__footer"></Footer>
    </div>

    <Modal :isOpen="isOpenModal" @close="isOpenModal = false" />
  </div>
</template>
<style>
html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  overflow-x: hidden;
}

* {
  box-sizing: border-box;
}
</style>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 10px;
  background: #fff;
  border-bottom: 1px solid #eee;
  flex-shrink: 0;
}

.logo {
  height: 24px;
  width: auto;
  display: block;
}

/* Основной контент справа */
.header-content {
  display: flex;
  align-items: center;
  gap: 100px;
  flex-grow: 1;
}

.frame-container {
  position: relative;
  display: inline-block;
  margin-top: 0;
}

.frame {
  height: 276px;
  width: auto;
  display: block;
}
.frame.text-lower {
  margin-top: 180px;
}
.request-btn-overlay {
  position: absolute;
  padding: 20px 35px;
  background: #4caf4f;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 18px;
  font-weight: 600;
  transition: all 0.3s;
  white-space: nowrap;
  z-index: 10;
}

.request-btn-overlay:hover {
  background: #43a047;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.image-placeholder {
  width: 300px;
  height: 200px;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px dashed #ccc;
}

.page__content {
  flex-grow: 1;
  padding: 1px;
  background: #f9f9f9;
}

.page__footer {
  padding: 1px;
  background: #333;
  color: white;
  text-align: center;
}
</style>
