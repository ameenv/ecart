import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Container, Row, Col, Table, Card, Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, emptyCart, incrementQuantity, removeFromCart } from '../redux/slices/cartSlice'
import { useNavigate } from 'react-router-dom'

function Cart() {

    const products = useSelector(state => state.cartReducer)
    const dispatch = useDispatch()

    // redirect page
    const navigate = useNavigate()

    const handleCartItemDecrement = (product) => {

        if (product.quantity > 1) {
            dispatch(decrementQuantity(product))
        } else {
            dispatch(removeFromCart(product))
        }
    }

    const handleCheckout = () => {
        alert("Your order is placed")
        dispatch(emptyCart())
        navigate('/')
    }

    return (
        <>
            <Header insideLanding={false} />
            <Container>
                <h2>Cart Summery</h2>
                <Row>
                    <Col lg={8} md={8} sm={12}>
                        <Table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Title</th>
                                    <th>Image</th>
                                    <th colSpan={2}>Quantity</th>
                                    <th>Price</th>
                                    <th>...</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    products.length > 0 ?

                                        products.map(item => (
                                            <tr>
                                                <td>{item.id}</td>
                                                <td>{item.title}</td>
                                                <td>
                                                    <img src={item.images[0]} alt="" width={60} />
                                                </td>
                                                <td colSpan={2}>
                                                    <div className='d-flex justify-content-start align-items-center gap-3'>
                                                        <button className='btn btn-outline-primary' onClick={() => handleCartItemDecrement(item)}>-</button>
                                                        <span>{item.quantity}</span>
                                                        <button className='btn btn-outline-primary' onClick={() => dispatch(incrementQuantity(item))}>+</button>
                                                    </div>
                                                </td>
                                                <td>{item.totalPrice}</td>
                                                <td>
                                                    <Button variant='outline-light' className='btn' onClick={() => dispatch(removeFromCart(item))}>
                                                        <i className="fa-solid fa-trash fa-lg" style={{ color: '#1e3050' }}></i>
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                        : (
                                            <div>
                                                <h1 className='text-white text-center'>Cart Empty</h1>  
                                            </div>
                                        )
                                }
                            </tbody>
                        </Table>

                        <div className='d-flex justify-content-end gap-3'>
                            <button className='btn btn-danger' onClick={() => dispatch(emptyCart())}>EMPTY CART</button>
                            <button className='btn btn-success'>SHOP MORE</button>
                        </div>
                    </Col>
                    <Col lg={4} md={4} sm={12}>
                        <Card>
                            <Card.Body>
                                <Card.Text>
                                    <div className='d-flex flex-column'>
                                        <h3>Total items: {products?.length}</h3>
                                        <h2>Total Amount: $ {products.reduce((a, b) => a + b.totalPrice, 0).toFixed(2)}</h2>
                                        <button className='btn btn-info' onClick={handleCheckout}>checkout</button>
                                    </div>
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
            <Footer />
        </>
    )
}

export default Cart