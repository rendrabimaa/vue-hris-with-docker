<!-- src/pages/DashboardPage.vue -->
<template>
  <div class="dashboard">
    <header class="dashboard-header">
      <div class="header-left">
        <div class="logo-small">HRIS</div>
      </div>
      <div class="header-right">
        <div v-if="user" class="user-info">
          <div class="avatar">{{ initials }}</div>
          <span class="user-name">{{ user.name }}</span>
        </div>
        <button class="btn-logout" @click="logout">Logout</button>
      </div>
    </header>

    <main class="dashboard-content">
      <div class="welcome-card">
        <h1>Selamat datang, {{ user?.name?.split(' ')[0] }} 👋</h1>
        <p>Berikut ringkasan aktivitas HRIS kamu hari ini.</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background: #eef0ff; color: #667eea;">👥</div>
          <div class="stat-info">
            <span class="stat-value">—</span>
            <span class="stat-label">Total Karyawan</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: #f0fdf4; color: #16a34a;">✅</div>
          <div class="stat-info">
            <span class="stat-value">—</span>
            <span class="stat-label">Kontrak Aktif</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: #fefce8; color: #ca8a04;">⏳</div>
          <div class="stat-info">
            <span class="stat-value">—</span>
            <span class="stat-label">Kontrak Segera Habis</span>
          </div>
        </div>

        <h2>Data Penggajian</h2>
    
        <!-- Panggil Komponen -->
        <ImportSalaryModal @success="handleImportSuccess" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuth } from 'src/composable/useAuth'
import ImportSalaryModal from 'src/components/ImportSalaryModal.vue'

const handleImportSuccess = (data: any) => {
  alert(`Import Berhasil! ${data.total_items} data gaji diproses.`)
  // panggil function re-fetch tabel daftar batch / item gaji disini
}

const { user, logout } = useAuth()

const initials = computed(() => {
  if (!user.value?.name) return '?'
  return user.value.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
})
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f9fafb;
}

.dashboard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 32px;
}

.logo-small {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #667eea;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a2e;
}

.btn-logout {
  background: transparent;
  border: 1px solid #e5e7eb;
  color: #6b7280;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.btn-logout:hover {
  background: #fef2f2;
  border-color: #fecaca;
  color: #dc2626;
}

.dashboard-content {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px;
}

.welcome-card {
  margin-bottom: 32px;
}

.welcome-card h1 {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 6px;
}

.welcome-card p {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.stat-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 22px;
  font-weight: 700;
  color: #1a1a2e;
}

.stat-label {
  font-size: 13px;
  color: #6b7280;
  margin-top: 2px;
}
</style>