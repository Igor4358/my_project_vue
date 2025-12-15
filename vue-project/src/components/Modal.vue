<script>
import { defineComponent, ref } from "vue";

export default defineComponent({
  props: {
    isOpen: {
      type: Boolean,
      default: false,
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const name = ref('');
    const phone = ref('');
    const errors = ref('');

    const handleSubmit = async (e) => {
      e.preventDefault();

      errors.value = '';

      if (!name.value || name.value.trim().length < 2) {
        errors.value = 'Имя должно быть минимум 2 символа';
        return;
      }

      if (!phone.value || phone.value.trim().length < 5) {
        errors.value = 'Телефон должен быть минимум 5 символов';
        return;
      }

      const submitButton = e.target.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Отправка...';
      submitButton.disabled = true;

      try {
        const response = await fetch('http://localhost:3000/posts/123', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: name.value.trim(),
            phone: phone.value.trim()
          })
        });

        const result = await response.json();

        if (result.success) {
          errors.value = '✅ ' + result.message;
          console.log('Успешно! Ответ сервера:', result);

          setTimeout(() => {
            name.value = '';
            phone.value = '';
            errors.value = '';
            emit('close');
          }, 2000);
        } else {
          errors.value = '❌ Ошибка при отправке формы';
        }

      } catch (error) {
        console.error('Ошибка:', error);
        errors.value = '❌ Ошибка соединения с сервером';
      } finally {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }
    };

    const clearError = () => {
      errors.value = '';
    };

    return {
      handleSubmit,
      name,
      phone,
      errors,
      clearError
    };
  },
})
</script>

<template>
  <div class="modal-overlay" v-if="isOpen" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal__close">
        <button @click="$emit('close')">✕</button>
      </div>
      <div class="modal__wrapper">
        <div class="modal__header">
          <h4 class="modal__header-title">Форма заявки 👋</h4>
          <p class="modal__header-description">
            Мы с вами свяжемся в течении нескольких минут
          </p>
        </div>
        <div class="modal__content">
          <form class="modal__form" @submit="handleSubmit">
            <div class="modal__form-input-row">
              <label for="fio" class="modal__form-input-label">Фио</label>
              <input
                  id="fio"
                  name="name"
                  class="modal__form-input"
                  placeholder="Иван Иванович Петров"
                  type="text"
                  @input="clearError"
                  v-model="name"
              />
            </div>
            <div class="modal__form-input-row">
              <label for="phone" class="modal__form-input-label">Телефон</label>
              <input
                  id="phone"
                  name="phone"
                  class="modal__form-input"
                  placeholder="+7 (999) 123-45-67"
                  type="tel"
                  @input="clearError"
                  v-model="phone"
              />
            </div>

            <div v-if="errors" class="modal__message" :class="{
              'modal__message--success': errors.includes('✅'),
              'modal__message--error': errors.includes('❌') || (!errors.includes('✅') && errors)
            }">
              {{ errors }}
            </div>

            <div class="modal__form-input-row">
              <button class="modal__form-button" type="submit">Позвоните мне</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 30px;
  border-radius: 10px;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;

  &__close {
    text-align: right;
    margin-bottom: 15px;

    button {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      padding: 5px;
      line-height: 1;
      color: #333;

      &:hover {
        color: #ff4444;
      }
    }
  }

  &__wrapper {
    width: 100%;
  }

  &__header {
    margin-bottom: 25px;
    text-align: center;

    &-title {
      margin: 0 0 10px 0;
      font-size: 24px;
      color: #333;
      font-weight: 600;
    }

    &-description {
      margin: 0;
      color: #666;
      font-size: 14px;
      line-height: 1.5;
    }
  }

  &__content {
    width: 100%;
  }

  &__form {
    &-input-row {
      margin-bottom: 20px;
    }

    &-input-label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      color: #333;
      font-size: 14px;
    }

    &-input {
      width: 100%;
      padding: 12px 15px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 16px;
      box-sizing: border-box;
      transition: border-color 0.3s;

      &:focus {
        outline: none;
        border-color: #4caf4f;
        box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
      }

      &::placeholder {
        color: #999;
      }
    }

    &-button {
      width: 100%;
      padding: 14px;
      background: #4caf4f;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s;

      &:hover:not(:disabled) {
        background: #43a047;
      }

      &:disabled {
        background: #ccc;
        cursor: not-allowed;
      }
    }
  }

  &__message {
    padding: 12px 15px;
    margin: 15px 0;
    border-radius: 6px;
    text-align: center;
    font-weight: 500;
    font-size: 14px;

    &--success {
      background-color: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }

    &--error {
      background-color: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }
  }
}

/* Адаптивность */
@media (max-width: 600px) {
  .modal {
    padding: 20px;

    &__header-title {
      font-size: 20px;
    }

    &__header-description {
      font-size: 13px;
    }

    &__form-input {
      padding: 10px 12px;
      font-size: 15px;
    }

    &__form-button {
      padding: 12px;
      font-size: 15px;
    }
  }
}
</style>
