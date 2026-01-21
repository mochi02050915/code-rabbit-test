<template>
  <div class="view04-container">
    <h1>SQL Query Tester</h1>

    <div class="input-section">
      <label for="sql-input">SQL Query:</label>
      <textarea
        id="sql-input"
        v-model="sqlQuery"
        placeholder="Enter your SQL query..."
        class="sql-input"
      ></textarea>
      <button @click="executeQuery" class="execute-button" :disabled="loading">
        {{ loading ? 'Executing...' : 'Execute' }}
      </button>
    </div>

    <div class="result-section">
      <h2>Result</h2>

      <div v-if="loading" class="result-loading">Loading...</div>

      <div v-else-if="error" class="result-error"><strong>Error:</strong> {{ error }}</div>

      <div v-else-if="result" class="result-content">
        <div class="result-item">
          <label>SQL Query Sent:</label>
          <pre class="result-value">{{ result.sql }}</pre>
        </div>
        <div class="result-item">
          <label>Received At:</label>
          <pre class="result-value">{{ formatDate(result.received_at) }}</pre>
        </div>
      </div>

      <div v-else class="result-empty">No results yet. Enter a SQL query and click Execute.</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useApiData } from '@/composables/useApiData'
import { API_0002 } from '@/constants/api-const'

const sqlQuery = ref('')
const validationError = ref(null)

// API からデータを取得
const {
  data: result,
  loading,
  error,
  fetch: fetchData,
} = useApiData(null, {
  transformData: (result) => result.data,
})

/**
 * SQL クエリを実行
 */
const executeQuery = async () => {
  validationError.value = null
  error.value = null

  if (!sqlQuery.value.trim()) {
    validationError.value = 'Please enter a SQL query'
  }

  if (validationError.value) {
    error.value = validationError.value
    return
  }

  // クエリパラメータを含めてAPIを呼び出し
  const url = `${API_0002}?sql=${encodeURIComponent(sqlQuery.value)}`
  await fetchData(url)
}

/**
 * 日時をフォーマット
 */
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString()
}
</script>

<style scoped>
.view04-container {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

h1 {
  color: #333;
  margin-bottom: 30px;
  font-size: 28px;
}

h2 {
  color: #555;
  margin-top: 30px;
  margin-bottom: 15px;
  font-size: 20px;
}

.input-section {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  margin-bottom: 30px;
}

label {
  display: block;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.sql-input {
  width: 100%;
  min-height: 120px;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 15px;
  box-sizing: border-box;
  resize: vertical;
}

.sql-input:focus {
  outline: none;
  border-color: #1976d2;
  box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1);
}

.execute-button {
  background-color: #1976d2;
  color: white;
  padding: 10px 24px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.execute-button:hover:not(:disabled) {
  background-color: #1565c0;
}

.execute-button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.result-section {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.result-loading {
  padding: 20px;
  text-align: center;
  color: #1976d2;
  font-size: 16px;
}

.result-error {
  padding: 15px;
  background-color: #ffebee;
  border: 1px solid #f5a5a5;
  border-radius: 4px;
  color: #d32f2f;
}

.result-content {
  background-color: white;
  padding: 15px;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.result-item {
  margin-bottom: 15px;
}

.result-item:last-child {
  margin-bottom: 0;
}

.result-item label {
  margin-bottom: 5px;
  font-size: 14px;
}

.result-value {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #ddd;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 13px;
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-x: auto;
}

.result-empty {
  padding: 30px;
  text-align: center;
  color: #999;
  font-style: italic;
}
</style>
