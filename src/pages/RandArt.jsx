import { useState, useEffect } from 'react'
import Back from '../components/Back'
import { puter } from "@heyputer/puter.js";

function RandArt() {
    const [data, setData] = useState(null) // Estado para almacenar los datos
    const [loading, setLoading] = useState(true) // Estado para manejar la carga
    const [analisis, setAnalisis] = useState(null) // Estado para almacenar el análisis de OpenAI
    const [reload, setReload] = useState(0) // Variable auxiliar para forzar recarga

    const getRandomId = () => Math.floor(Math.random() * 158500) + 1

    const speak = (text) => {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'es-ES' // Configura el idioma a español
        window.speechSynthesis.cancel() // Para si ya estaba hablando
        window.speechSynthesis.speak(utterance)
    }

    // Lógica para obtener datos
    useEffect(() => {
      let isMounted = true // Bandera para saber si este efecto sigue activo

      const fetchData = async () => {
        setLoading(true)
        setData(null)
        setAnalisis(null) // <--- Limpiamos el análisis anterior
        let currentData = null
        while ((currentData === null || currentData.status === 404) && isMounted) {
            try {
                let randomId = getRandomId()
                const response = await fetch(`https://api.artic.edu/api/v1/artworks/${randomId}`)
                const result = await response.json()
                if (result.status !== 404 && (result.data.artwork_type_title.includes('Print') || result.data.artwork_type_title.includes('Drawing'))) {
                    currentData = result
                    if (isMounted) {
                        setData(result.data)
                        console.log('ID:', result.data.id)

                        // OpenAI analisis
                        puter.ai.chat(
                            `Título: ${result.data.title}, Artista: ${result.data.artist_display}, Fecha: ${result.data.date_display}. Fusiona el contexto y lo que el autor quiere transmitir en una misma explicacion para el publico general como si le estuvieras contando una historia. Usa como muy maximo 100 palabras. En caso de que sea una obra simple sin mucho misterio, puedes precisarlo y ser breve`, 
                            `https://www.artic.edu/iiif/2/${result.data.image_id}/full/843,/0/default.jpg`,
                            { model: "gpt-5-nano" }
                        ).then(response => {
                            if (isMounted) { // Solo actualizamos si el usuario NO ha recargado
                                const texto = typeof response === 'string' ? response : (response?.message?.content || response?.choices?.[0]?.message?.content || JSON.stringify(response))
                                setAnalisis(texto);
                                // speak(texto) // Si quieres que hable automático, descomenta esto (aunque los navegadores a veces lo bloquean si no haces click)
                            }
                        });
                        // End OpenAI analisis
                    }
                    break

                }
            } catch (error) {
                console.error('Error al obtener los datos:', error)
                break
            }
        }
        if (isMounted) setLoading(false) // Finaliza el estado de carga
      }
  
      fetchData()

      return () => {
        isMounted = false // Cancelamos todo al desmontar o recargar
        window.speechSynthesis.cancel() // Paramos el audio si estaba hablando
      }
    }, [reload])
    
    return (
    <div>
        <Back />

        {/* Contenido de la página */}
        <h2>RandArt 🔥🔥</h2>

        {/* Contenedor con altura mínima reservada para evitar saltos de layout */}
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {loading && <p>Loading...</p>}
            
            {data && (
                <div style={{ display: 'flex', width: '100%', alignItems: 'center' }}>
                    <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                        <img src={`https://www.artic.edu/iiif/2/${data.image_id}/full/843,/0/default.jpg`} alt={`Cuadro: ${data.title}`} style={{ height: '60vh', maxWidth: '100%', objectFit: 'contain' }} />
                    </div>
                    <div style={{ flex: 1, textAlign: 'center', padding: '20px' }}>
                        <h3>{data.title}</h3>
                        <p>{data.artist_display}</p>
                        <p>{data.date_display}</p>
                        <p>{analisis ? analisis : <i>🔮 Analizando imagen...</i>}</p>
                        {analisis && <button onClick={() => speak(analisis)}>🔊 Escuchar</button>}
                    </div>
                </div>
            )}
        </div>

        <button onClick={() => setReload(r => r + 1)} style={{ marginTop: '20px' }}>
            🔄 Cargar otra obra
        </button>

    </div>
  )
}

export default RandArt