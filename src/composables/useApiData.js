import { ref } from 'vue'

/**
 * APIからデータを取得する汎用コンポーザブル
 *
 * @param {string} url - フェッチするURL（オプション、fetch時に指定も可能）
 * @param {Object} options - オプション設定
 * @param {Function} options.transformData - レスポンスデータの変換関数
 * @param {Object} options.requestOptions - fetch()に渡すオプション（method, headers等）
 * @returns {Object} { data, loading, error, fetch, reset }
 *
 * @example
 * const { data, loading, error, fetch } = useApiData('http://localhost/test0001')
 * onMounted(() => fetch())
 *
 * @example
 * const { data, loading, error, fetch } = useApiData(
 *   'http://localhost/test0001',
 *   {
 *     transformData: (result) => result.data,
 *     requestOptions: { method: 'GET', headers: { 'X-Custom': 'value' } }
 *   }
 * )
 *
 * @example
 * const { data, loading, error, fetch } = useApiData(null, { transformData: (r) => r.data })
 * // fetch の呼び出し時に URL を指定
 * fetch('http://localhost/test0002?sql=SELECT+*+FROM+users')
 */
export function useApiData(url, options = {}) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetch = async (dynamicUrl) => {
    const finalUrl = dynamicUrl || url

    if (!finalUrl) {
      error.value = 'URL is required'
      return
    }

    try {
      loading.value = true
      error.value = null

      const response = await window.fetch(finalUrl, options.requestOptions)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()

      // 変換関数が指定されている場合は適用
      if (options.transformData && typeof options.transformData === 'function') {
        data.value = options.transformData(result)
      } else if (result.success && Array.isArray(result.data)) {
        // デフォルト: result.data が配列の場合
        data.value = result.data
      } else if (result.success && result.data) {
        // デフォルト: result.data が存在する場合
        data.value = result.data
      } else {
        // デフォルト: レスポンス全体を返す
        data.value = result
      }
    } catch (err) {
      error.value = `Failed to fetch data: ${err.message}`
      console.error('useApiData error:', err)
    } finally {
      loading.value = false
    }
  }

  const reset = () => {
    data.value = null
    loading.value = false
    error.value = null
  }

  return {
    data,
    loading,
    error,
    fetch,
    reset,
  }
}
