import { ref, computed } from 'vue';

const STORAGE_KEY = 'contacts';

function loadFromLocalStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  try {
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const contacts = ref(loadFromLocalStorage());

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts.value));
}

function sort() {
  contacts.value.sort((a, b) =>
    (a.lastName || '').localeCompare(b.lastName || '')
  );
}
sort();

function addContact(contact) {
  const id = Date.now().toString();
  contacts.value.push({ id, ...contact });
  sort();
  save();
  return id;
}

function updateContact(id, data) {
  const i = contacts.value.findIndex(c => c.id === id);
  if (i !== -1) {
    contacts.value[i] = { ...contacts.value[i], ...data };
    sort();
    save();
  }
}

function deleteContact(id) {
  contacts.value = contacts.value.filter(c => c.id !== id);
  save();
}

function getById(id) {
  return contacts.value.find(c => c.id === id);
}

export function useContactsStore() {
  return { contacts, addContact, updateContact, deleteContact, getById };
}
