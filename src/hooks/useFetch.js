import { useEffect, useState } from "react"

export function useFetch(fetchFunction) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const result = await fetchFunction()
        setData(result)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [fetchFunction])

  return { data, loading }
}