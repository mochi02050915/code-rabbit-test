<template>
  <div class="base-table-wrapper">
    <table class="base-table">
      <thead v-if="safeColumns.length">
        <tr>
          <th v-for="column in safeColumns" :key="column.key">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in safeRows" :key="item.id ?? index">
          <td v-for="column in safeColumns" :key="column.key">
            {{ getNestedValue(item, column.key) }}
          </td>
        </tr>
        <tr v-if="safeRows.length === 0" class="empty-row">
          <td :colspan="safeColumns.length" class="empty-message">No data available</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /**
   * テーブルの列定義
   * @example
   * [
   *   { key: 'id', label: 'ID' },
   *   { key: 'name', label: 'Name' },
   *   { key: 'email', label: 'Email' }
   * ]
   */
  columns: {
    type: Array,
    default: () => [],
    validator: (value) => {
      return !value || value.every((col) => col.key && col.label)
    },
  },

  /**
   * テーブルの行データ
   * @example
   * [
   *   { id: 1, name: 'John', email: 'john@example.com' },
   *   { id: 2, name: 'Jane', email: 'jane@example.com' }
   * ]
   */
  rows: {
    type: Array,
    default: () => [],
  },
})

/**
 * null/undefined をチェックして安全に配列に変換
 */
const safeColumns = computed(() => props.columns ?? [])
const safeRows = computed(() => props.rows ?? [])

/**
 * ネストされたオブジェクトのプロパティ値を取得
 * @param {Object} obj - オブジェクト
 * @param {string} path - キーパス (例: 'user.name')
 */
const getNestedValue = (obj, path) => {
  return path.split('.').reduce((current, prop) => current?.[prop], obj) ?? '-'
}
</script>

<style scoped>
.base-table-wrapper {
  overflow-x: auto;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.base-table {
  width: 100%;
  border-collapse: collapse;
  background-color: white;
}

.base-table thead {
  background-color: #f5f5f5;
}

.base-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #ddd;
}

.base-table td {
  padding: 12px;
  border-bottom: 1px solid #eee;
}

.base-table tbody tr:hover {
  background-color: #f9f9f9;
}

.base-table tbody tr:nth-child(even) {
  background-color: #fafafa;
}

.empty-row {
  background-color: #f9f9f9;
}

.empty-message {
  text-align: center;
  color: #999;
  font-style: italic;
}
</style>
