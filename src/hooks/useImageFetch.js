import React, { useState } from 'react'
import { ENV } from '../config/env'
import { PixabayService } from '../services/pixabay.service'

export const useImageFetch = () => {
    const [images, setImages] = useState([])
    const [loading, setLoading] = useState(false)
    const [loadingMore, setLoadingMore] = useState(false)
    const [error, setError] = useState(null)
    const [hasMore, setHasMore] = useState(true)

    const fetchImages = async (searchQuery, pageNum = 1, apend = false) => {
        if (apend) {
            setLoadingMore(true);
            await new Promise(resolve => setTimeout(resolve, ENV.LOAD_MORE_DELAY))
        } else {
            setLoading(true)
        }
        setError(null)

        try {
            const perPage = apend ? ENV.PER_PAGE_LOAD_MORE : ENV.PER_PAGE_INITIAL

            const data = await PixabayService.fetchImages(searchQuery, pageNum, perPage)

            if (data.hits && data.hits.length > 0) {
                if (apend) {
                    setImages(prev => [...prev, ...data.hits])
                } else {
                    setImages(data.hits)
                }
                setHasMore(data.hits.length === perPage)
            } else {
                setError("No images found")
                setHasMore(false)
            }

        } catch (err) {
            setError(err.message)
            setHasMore(false)
        } finally {
            setLoading(false)
            setLoadingMore(false)
        }
    }

    const resetImages = () => {
        setImages([])
        setHasMore(true)
    }


    return { images, loading, loadingMore, error, hasMore, fetchImages, resetImages }
}


