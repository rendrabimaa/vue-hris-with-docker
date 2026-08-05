<script setup lang="ts">

import { ref } from 'vue'
import axios from 'axios'


interface ImportResponse {
    message: string,
    batch_id: number,
    total_items: number,
}

const emit = defineEmits<{
    (e: 'success', data: ImportResponse): void
}> ()

const isModalOpen = ref<boolean>(false)
const selectedFile = ref<File | null>(null)
const isLoading = ref<boolean>(false)
const errorMessage = ref<string>('')

const openModal = () => {
    isModalOpen.value = true
    errorMessage.value = ''
    selectedFile.value = null
}

const closeModal = () => {
    if (isLoading.value) return
    isModalOpen.value = false
}

const handleFileChange = (event: Event) => {
    const target = event.target as HTMLInputElement
    if(target.files && target.files[0]) {
        selectedFile.value = target.files[0]
        errorMessage.value = ''
    }
}

const submitImport = async () => {
    if(!selectedFile.value) {
        errorMessage.value = 'Silahkan pilih file Excel terlebih dahulu.'
        return
    }

    const formData = new FormData()
    formData.append('file', selectedFile.value)

    isLoading.value = true
    errorMessage.value = ''

    const token = localStorage.getItem('token')

    try {
        const response = await axios.post<ImportResponse>(
            'http://localhost:8000/api/salary/import',
            formData,
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            }
        )

        emit('success', response.data)
        closeModal()
    } catch ( err: any ) {
        errorMessage.value = err.response?.data?.message || 'Gagal mengunggah file. Pastikan format sesuai.'
    } finally {
        isLoading.value = false
    }
}
</script>


<template>
    <button type="button" class="btn-import" @click="openModal">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="17 8 12 3 7 8"/>
        <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
        Import Excel Gaji
    </button>

    <div v-if="isModalOpen" class="modal-overlay" @click.self="closeModal">
        <div class="modal-card">
            <div class="modal-header">
                <h3>Import Data Gaji Karyawan</h3>
                <button class="close-btn" :disabled="isLoading" @click="closeModal">&times;</button>
            </div>

            <div class="modal-body">
                <p class="description">
                    Unggah file spreadsheet (.xlsx / .xls) sesuai dengan template HRIS.
                </p>

                <div class="file-input-wrapper">
                    <input
                        type="file"
                        accept=".xlsx, .xls"
                        :disabled="isLoading"
                        @change="handleFileChange"
                    />
                </div>

                <p v-if="errorMessage" class="error-text">
                    {{ errorMessage }}
                </p>
            </div>

            <div class="modal-footer">
                <button class="btn-cancel" :disabled="isLoading" @click="closeModal">Batal</button>
                <button class="btn-submit" :disabled="isLoading || !selectedFile" @click="submitImport">
                    <span v-if="isLoading">Proses Import ...</span>
                    <span v-else>Upload & Import</span>
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.btn-import {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #10b981;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}
.btn-import:hover {
  background-color: #059669;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-card {
  background: #ffffff;
  border-radius: 8px;
  width: 100%;
  max-width: 480px;
  padding: 20px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 12px;
}

.close-btn {
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
}

.modal-body {
  margin: 16px 0;
}

.description {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 12px;
}

.file-input-wrapper input {
  width: 100%;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
}

.error-text {
  color: #ef4444;
  font-size: 13px;
  margin-top: 8px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  border-top: 1px solid #e5e7eb;
  padding-top: 12px;
}

.btn-cancel {
  background: #f3f4f6;
  color: #374151;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-submit {
  background: #2563eb;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>