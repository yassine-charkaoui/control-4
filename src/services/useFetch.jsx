import axios from 'axios'
import { useEffect, useState } from 'react'

function useFetch(url) {
  const [data, setData] = useState()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  
  useEffect(() => {
    axios.get(url).then(res => {
      setData(res.data)
      setLoading(false)
    })
    .catch(() => {
      setError('there is a  problem while fetching data')
      setLoading(false)
    })

  }, [url])

  return { data, loading, error }
}

export default useFetch
