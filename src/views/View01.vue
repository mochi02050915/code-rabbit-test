<template>
  <div class="view01-container">
    <h1>API Data Table</h1>

    <div v-if="loading" class="loading">Loading data...</div>

    <div v-else-if="error" class="error">
      {{ error }}
    </div>

    <div v-else>
      <BaseTable :columns="tableColumns" :rows="tableData" />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import BaseTable from '@/components/base/BaseTable.vue'
import { useApiData } from '@/composables/useApiData'
import { API_0001 } from '@/constants/api-const'

// テーブル列の定義
const tableColumns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
]

// API からデータを取得
const {
  data: tableData,
  loading,
  error,
  fetch: fetchData,
} = useApiData(API_0001, {
  transformData: (result) => result.data || [],
})

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.view01-container {
  padding: 20px;
  max-width: 1000px;
  margin: 0 auto;
}

h1 {
  color: #333;
  margin-bottom: 20px;
  font-size: 24px;
}

.loading,
.error {
  padding: 20px;
  border-radius: 4px;
  text-align: center;
  font-size: 16px;
}

.loading {
  background-color: #e3f2fd;
  color: #1976d2;
}

.error {
  background-color: #ffebee;
  color: #d32f2f;
}
</style>
