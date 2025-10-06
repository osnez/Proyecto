import React, { useEffect, useState } from 'react'
import { Page, Text, View, Document, StyleSheet, Font, Image } from '@react-pdf/renderer'
import axios from 'axios'
import { format } from 'date-fns'
import ROUTES from '../../../../Routes'

// Fuente institucional
Font.register({
  family: 'Gotham',
  src: './fonts/Gotham-Book.ttf',
  fontWeight: 'normal'
})

Font.register({
  family: 'Gotham',
  src: './fonts/Gotham-Bold.ttf',
  fontWeight: 'bold'
})

// Estilos para el documento PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#fff',
    position: 'relative',
    paddingTop: 80,
    paddingBottom: 50,
    fontFamily: 'Gotham',
    minHeight: '100%'
  },

  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 'auto'
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: 'auto',
    zIndex: -1
  },

  section: {
    margin: 10,
    padding: 10,
    flexGrow: 1
  },

  title: {
    fontSize: '14px',
    width: '100%',
    textAlign: 'center',
    letterSpacing: '1.3px',
    marginBottom: 10,
    fontWeight: 'bold'
  },

  card: {
    flexDirection: 'column',
    marginBottom: 15,
    padding: 10,
    borderBottom: '2px solid #9f2241',
    position: 'relative'
  },

  cardInformation: {
    flexDirection: 'row'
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

  cardId: {
    fontSize: 8,
    color: '#de5500',
    fontWeight: 700,
    position: 'absolute',
    top: 0,
    left: 25
  },

  cardName: {
    fontSize: 14,
    color: '#9f2241',
    fontWeight: 700
  },

  cardLab: {
    fontSize: 12,
    fontWeight: 'semibold'
  },

  cardDate: {
    fontSize: 8,
    position: 'absolute',
    top: 1,
    right: 2,
    fontWeight: 'bold'
  },

  cardTime: {
    fontSize: 8,
    position: 'absolute',
    top: 12,
    right: 2,
    fontWeight: 'bold'
  },

  cardAdmin: {
    fontSize: 10,
    position: 'absolute',
    bottom: 3,
    right: 4,
    fontWeight: 'bold'
  },

  // Estilos para la tabla
  cardTable: {
    marginTop: 10,
    width: '100%'
  },

  tableRow: {
    flexDirection: 'row',
    marginBottom: 5,
    paddingLeft: 5,
    paddingRight: 5
  },

  tableColumn: {
    width: '50%',
    fontSize: 10,
    padding: 5,
    borderBottom: '1px solid #3e4a50',
    textAlign: 'center'
  },

  tableHeaderColumn: {
    width: '50%',
    fontSize: 10,
    padding: 5,
    textAlign: 'center'
  },

  tableHeader: {
    backgroundColor: '#9f2241',
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    padding: 5
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: -1
  }
})

function LoanHistory() {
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
        setError('Error al cargar los Membretes')
      })
  }, [])

  useEffect(() => {
    axios
      .get(ROUTES.DOCUMENT_LOAN_HISTORY)
      .then((response) => {
        // Asignar los datos recibidos al estado
        setData(response.data.result)
      })
      .catch((error) => {
        console.error('Error al obtener los datos:', error)
      })
  }, [])

  // Agrupar los prestamos
  const groupedData = data.reduce((acc, item) => {
    if (!acc[item.idPrestamo]) {
      acc[item.idPrestamo] = { materials: [], observations: {} }
    }
    acc[item.idPrestamo].materials.push(item)
    return acc
  }, {})

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {letterheadTop && <Image source={{ uri: letterheadTop }} style={styles.header} />}
        <View style={styles.section}>
          <Text style={styles.title}>Historial de Prestamos</Text>

          {/* Generar una tarjeta por cada idPrestamo único */}
          {Object.keys(groupedData).length === 0 ? (
            <Text style={styles.title}>NO HAY HISTORIAL DE PRESTAMOS</Text>
          ) : (
            Object.keys(groupedData).map((idPrestamo, index) => {
              const { materials } = groupedData[idPrestamo]
              const firstItem = materials[0] // Tomamos el primer item para los datos comunes

              return (
                <View key={index} style={styles.card}>
                  <View style={styles.cardInformation}>
                    {/* Foto */}
                    <Image
                      source={{ uri: firstItem.foto }}
                      style={styles.cardImage}
                      onError={(e) => console.error('Error loading image:', e)}
                    />
                    <Text style={styles.cardId}>{idPrestamo}</Text>

                    {/* Información común */}
                    <View style={styles.cardContent}>
                      <Text style={styles.cardName}>Matricula: {firstItem.matricula}</Text>
                      <Text style={styles.cardName}>
                        {firstItem.nombre_alumno} {firstItem.ap1_alumno} {firstItem.ap2_alumno}
                      </Text>
                      <Text style={styles.cardText}>Grupo: {firstItem.grupo}</Text>
                      <Text style={styles.cardText}>Carrera: {firstItem.carrera}</Text>
                      <Text style={styles.cardDate}>
                        Fecha: {format(firstItem.fechaPrestamo, 'dd/MM/yyyy')}
                      </Text>
                      <Text style={styles.cardTime}>
                        Hora: {format(firstItem.fechaPrestamo, 'HH:mm')}
                      </Text>
                      <Text style={styles.cardAdmin}>
                        Responsable: {firstItem.nombre_responsable} {firstItem.ap1_responsable}{' '}
                        {firstItem.ap2_responsable}
                      </Text>
                    </View>
                  </View>

                  {/* Tabla de CantidadSolicitada y Material */}
                  <View style={styles.cardTable}>
                    <View style={styles.tableRow}>
                      <View style={styles.tableHeaderColumn}>
                        <Text style={styles.tableHeader}>Cantidad</Text>
                      </View>
                      <View style={styles.tableHeaderColumn}>
                        <Text style={styles.tableHeader}>Material</Text>
                      </View>
                    </View>
                    {materials.map((item, index) => (
                      <View key={index} style={styles.tableRow}>
                        <View style={styles.tableColumn}>
                          <Text>{item.CantidadSolicitada}</Text>
                        </View>
                        <View style={styles.tableColumn}>
                          <Text>{item.material}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                </View>
              )
            })
          )}
        </View>
        {letterheadBottom && <Image source={{ uri: letterheadBottom }} style={styles.footer} />}
      </Page>
    </Document>
  )
}

export default LoanHistory
