import React, { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useParams } from 'react-router-dom'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'

function View() {
  const { id } = useParams()
  const [product, setProduct] = useState({})
  const dispatch = useDispatch()
  const wishlist = useSelector(state => state.wishlistReducer)
  const cartProducts = useSelector(state => state.cartReducer)

  useEffect(() => {
    if (localStorage.getItem('allProducts')) {
      const allProducts = JSON.parse(localStorage.getItem('allProducts'))
      const filteredProduct = allProducts.find(item => item.id == id)
      setProduct(filteredProduct)
    }
  }, [])

  const handleWishlist = (productdetails) => {
    const existingProduct = wishlist.find(p => p.id == productdetails.id)
    if (existingProduct) {
      alert("Product already exists.")
    }
    else {
      dispatch(addToWishlist(productdetails))  // {type : 'addToWishlist', payload: {}}
    }
  }

  const handleAddToCart = (productdetails) => {

    // const existingProduct = cartProducts.filter(pro => pro.id == productdetails.id)
    // if (existingProduct) {
    //   dispatch(addToCart(productdetails))

    //   alert("Cart Item Incremented")
    // }
    // else {
      dispatch(addToCart(productdetails))
      
    // }

  }

  return (
    <>
      <Header />
      <Container className='my-5'>
        <Row>
          <Col lg={6} md={6} sm={12}>
            <img src={product.thumbnail} alt={product.title} />
          </Col>
          <Col lg={6} md={6} sm={12}>
            <div>
              <h3>product id: {product.id}</h3>
              <h2>{product.title}</h2>
              <h2>$ {product.price}</h2>
              <p className='my-3 fs-5'>{product.description}</p>

              <div className='d-flex justify-content-between align-items-center'>
                <button className='btn btn-secondary' onClick={() => handleWishlist(product)}><i className="fa-solid fa-heart-circle-plus fa-lg" style={{ color: "#246631" }}></i></button>
                <button className='btn btn-secondary' onClick={() => handleAddToCart(product)}><i className="fa-solid fa-cart-plus fa-lg" style={{ color: "#1b5525" }}></i></button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <Footer />
    </>
  )
}

export default View