import { reactive } from 'vue';

export const modalState = reactive({
  isOpen: false
});

export const openQuoteModal = () => {
  modalState.isOpen = true;
};

export const closeQuoteModal = () => {
  modalState.isOpen = false;
};
