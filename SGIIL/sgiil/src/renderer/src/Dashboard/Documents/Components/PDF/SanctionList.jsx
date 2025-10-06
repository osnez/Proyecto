import React, { useEffect, useState } from 'react'
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer'
import axios from 'axios'
import ROUTES from '../../../../Routes'

// Fuente institucional
Font.register({
  family: 'Gotham',
  src: './fonts/Gotham-Book.ttf'
})

Font.register({
  family: 'Gotham',
  src: './fonts/Gotham-Bold.ttf',
  fontWeight: 'bold'
})

// Estilos para el documento PDF
const styles = StyleSheet.create({
  page: {
    position: 'relative',
    fontFamily: 'Gotham'
  },

  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10
  },

  mainContainer: {
    position: 'absolute',
    top: 105,
    width: '100%',
    height: '78%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: 50,
    paddingRight: 50
  },

  title: {
    fontSize: 14,
    width: '100%',
    textAlign: 'center',
    letterSpacing: 1.3,
    fontWeight: 'bold'
  },

  card: {
    width: '100%',
    flexDirection: 'row',
    marginBottom: 15,
    padding: 10,
    borderBottom: '1px solid #ff8a65',
    position: 'relative'
  },

  cardImage: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    marginRight: '15px'
  },

  cardContent: {
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
    gap: '7px'
  },

  cardText: {
    fontSize: 10
  },

  cardName: {
    fontSize: 14,
    color: '#9f2241',
    fontWeight: 'bold'
  },

  cardDate: {
    fontSize: 8,
    position: 'absolute',
    bottom: 1,
    right: 2,
    fontWeight: 'bold'
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: -1
  }
})

function SanctionList() {
  const [data, setData] = useState([])
  const [letterheadTop, setLetterheadTop] = useState(null)
  const [letterheadBottom, setLetterheadBottom] = useState(null)

  useEffect(() => {
    axios
      .get(ROUTES.GET_LETTERHEAD)
      .then((response) => {
        response.data.result.map((img) => {
          if (img.id === 'S') {
            setLetterheadTop(`http://localhost:10001${img.membrete}`)
          }
          if (img.id === 'I') {
            setLetterheadBottom(`http://localhost:10001${img.membrete}`)
          }
        })
      })
      .catch((error) => {
        console.error('Error al cargar los Membretes', error)
      })
  }, [])

  useEffect(() => {
    axios
      .get(ROUTES.DOCUMENT_SANCTION_HISTORY)
      .then((response) => {
        setData(response.data.result)
      })
      .catch((error) => {
        console.error('Error al obtener los datos:', error)
      })
  }, [])

  const cardHeight = 160 // Altura de cada tarjeta en píxeles
  const pageHeight = 842 * 0.78 // Altura del contenedor principal en la página (78%)
  const maxCardsPerPage = Math.floor(pageHeight / cardHeight) // Máximo de tarjetas por página

  const pages = []
  for (let i = 0; i < data.length; i += maxCardsPerPage) {
    pages.push(data.slice(i, i + maxCardsPerPage))
  }

  // Si no hay datos, mostramos una página vacía con el mensaje
  if (data.length === 0) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          {letterheadTop && <Image source={{ uri: letterheadTop }} style={styles.header} />}
          <View style={styles.mainContainer}>
            <Text style={styles.title}>Lista de adeudos</Text>
            <Text>NO HAY ADEUDOS DE MATERIAL</Text>
          </View>
          {letterheadBottom && <Image source={{ uri: letterheadBottom }} style={styles.footer} />}
        </Page>
      </Document>
    )
  }

  return (
    <Document>
      {pages.map((pageData, pageIndex) => (
        <Page size="A4" key={pageIndex} style={styles.page}>
          {letterheadTop && <Image source={{ uri: letterheadTop }} style={styles.header} />}

          <View style={styles.mainContainer}>
            <Text style={styles.title}>Lista de adeudos</Text>

            {pageData.map((item, index) => (
              <View key={index} style={styles.card}>
                <Image source={{ uri: item.foto }} style={styles.cardImage} />
                <View style={styles.cardContent}>
                  <Text style={styles.cardName}>
                    Alumno: {item.nombre} {item.ap1} {item.ap2}
                  </Text>
                  <Text style={styles.cardText}>Grupo: {item.grupo}</Text>
                  <Text style={styles.cardText}>Material: {item.material}</Text>
                  <Text style={styles.cardText}>Observación: {item.observacion}</Text>
                </View>
              </View>
            ))}
          </View>

          {letterheadBottom && <Image source={{ uri: letterheadBottom }} style={styles.footer} />}
        </Page>
      ))}
    </Document>
  )
}

export default SanctionList
