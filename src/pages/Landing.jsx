import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import View from './View'
import { Container, Card, Row, Col, Spinner } from 'react-bootstrap'
import { fetchProducts } from '../redux/slices/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Pagination from '../components/Pagination'

// function ProductItem({ id, name, imgUrl }) {
//   return (
//     <Card style={{ width: '18rem' }}>
//       <Card.Img variant='top' src={imgUrl} style={{ width: 'inherit', height: '18rem' }} />
//       <Card.Body className='text-center'>
//         <Card.Title>{name}</Card.Title>
//         <Card.Text>
//           <Card.Link href={`/view/${id}`}>view more...</Card.Link>
//         </Card.Text>
//       </Card.Body>
//     </Card>
//   )
// }

function Landing() {

  const { allProducts, loading, error } = useSelector(state => state.productReducer)
  const dispatch = useDispatch()
  // console.log(allProducts, loading)
  const [currentPage, setCurrentPage] = useState(1)

  const productPerPage = 8
  let endIndex = currentPage * productPerPage
  let startIndex = endIndex - productPerPage
  let currentProducts = allProducts.slice(startIndex, endIndex)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

  return (
    <>
      <Header insideLanding={true} />
      <Container>
        <Row>
          {
            loading ?
              <div className='text-center mt-5'>
                <Spinner animation="border" variant="primary" />
              </div>
              :
              currentProducts?.length > 0 ?
                currentProducts.map(item => (
                  <Col lg={3} md={4} sm={12} className='d-flex justify-content-center gap-3 my-3' key={item.id}>
                    {/* <ProductItem id={item.id} name={item.title} imgUrl={item.images[0]} /> */}
                    <Card style={{ width: '18rem' }}>
                      <Card.Img variant='top' src={item.images[0]} style={{ width: 'inherit', height: '18rem' }} />
                      <Card.Body className='text-center'>
                        <Card.Title>{item.title}</Card.Title>
                        <Card.Text>
                          <Link to={`/view/${item.id}`}>view more...</Link>
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  </Col>
                ))
                :
                <div className='my-5'>
                  <h2 className='text-info text-center'>No Products found</h2>
                </div>
          }
          <div>
            <Pagination totalProducts={allProducts.length} productPerPage={productPerPage} setCurrentPage={setCurrentPage} currentPage={currentPage}/>
          </div>
        </Row>

      </Container>
      <Footer />
    </>
  )
}

export default Landing