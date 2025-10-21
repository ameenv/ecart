import React from 'react'

import Header from '../components/Header'
import Footer from '../components/Footer'
import { Card, Button, Container, Row, Col } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromWishList } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'

// function ProductItemWishCard({ name, imgUrl }) {
//     return (
//         <Card style={{ width: '18rem' }}>
//             <Card.Img variant='top' src={imgUrl} />
//             <Card.Body className='text-center'>
//                 <Card.Title className='text-primary'>{name}</Card.Title>
//                 <Card.Text>
//                     <div className='d-flex justify-content-between'>
//                         <Button variant='secondary' onClick={() => }><i class="fa-solid fa-heart-circle-minus fa-lg" style={{ color: "#246631" }}></i></Button>
//                         <Button variant='secondary'><i class="fa-solid fa-cart-plus fa-lg" style={{ color: "#1b5525" }}></i></Button>
//                     </div>
//                 </Card.Text>
//             </Card.Body>
//         </Card>
//     )
// }

function WishList() {

    const wishlist = useSelector(state => state.wishlistReducer)
    const cartItems = useSelector(state => state.cartReducer)
    const dispatch = useDispatch()

    const handleCart = (product) => {
        const existingProduct = cartItems.filter(pro => pro.id == product.id)
        if (existingProduct){
            dispatch(addToCart(product))
            dispatch(removeFromWishList(product))
            alert("Cart Item Incremented")
        }
        else {
            dispatch(addToCart(product))
            dispatch(removeFromWishList(product))
        }
    }
    
    return (
        <>
            <Header insideLanding={false} />

            <Container>
                <h1>Wishlist</h1>
                <Row>
                    {
                        wishlist?.length > 0 ?
                            wishlist.map(wishedItem => (
                                <Col lg={3} md={3} sm={12} className='my-3'>
                                    <Card style={{ width: '18rem' }}>
                                        <Card.Img variant='top' src={wishedItem.thumbnail} />
                                        <Card.Body className='text-center'>
                                            <Card.Title className='text-primary'>{wishedItem.name}</Card.Title>
                                            <Card.Text>
                                                <div className='d-flex justify-content-between'>
                                                    <Button variant='secondary' onClick={() => dispatch(removeFromWishList(wishedItem.id))}><i className="fa-solid fa-heart-circle-minus fa-lg" style={{ color: "#246631" }}></i></Button>
                                                    <Button variant='secondary' onClick={() => handleCart(wishedItem)}><i className="fa-solid fa-cart-plus fa-lg" style={{ color: "#1b5525" }}></i></Button>
                                                </div>
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))
                            : (
                                <div>
                                    <h1>Wishlist empty</h1>
                                </div>
                            )
                    }   
                </Row>
            </Container>
            <Footer />
        </>
    )
}

export default WishList