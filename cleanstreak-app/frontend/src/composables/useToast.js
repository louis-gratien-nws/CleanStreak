import { ref } from 'vue';

const message = ref('');
const type = ref('info');
const visible = ref(false);
let timeoutId = null;

export function useToast() {
  function showToast(nextMessage, nextType = 'info', duration = 2200) {
    message.value = nextMessage;
    type.value = nextType;
    visible.value = true;

    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      visible.value = false;
    }, duration);
  }

  return {
    message,
    type,
    visible,
    showToast,
  };
}
