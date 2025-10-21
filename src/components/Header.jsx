import React from 'react'
import { Navbar, Nav, Container, Badge } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../redux/slices/productSlice'

function Header({ insideLanding }) {

    const wishlistcount = useSelector(state => state.wishlistReducer)
    const productCount = useSelector(state => state.cartReducer)  

    const dispatch = useDispatch()

    const handleWishlistCount = () => {
        // navigator
    }

    // const handleOnChangeListener = (value) => {
    //     // searchProduct    
    //     console.log(value)
    // }

    return (
        <>
            <Navbar className='bg-info'>
                <Container>
                    <Link to={'/'} style={{textDecoration: 'none'}}>
                        <Navbar.Brand className='text-white fw-bold'>
                            <img src="https://cdn.iconscout.com/icon/free/png-256/free-shopify-226579.png?f=webp" alt="" width={70} />
                            {' '}
                            Shopify
                        </Navbar.Brand>
                    </Link>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        {
                            insideLanding &&
                            <input onChange={(e) => dispatch(searchProduct(e.target.value))} type="text" className='form-control w-25' placeholder='search product by name' style={{ marginLeft: 'auto' }} />
                        }
                        <Nav className="ms-auto d-flex justify-content-between align-items-center">
                            <i className="fa-solid fa-heart fa-lg ms-5" style={{ color: '#ac3b15' }} onClick={handleWishlistCount}></i><Badge>{wishlistcount.length}</Badge>
                            <i className="fa-solid fa-cart-shopping fa-lg ms-5" style={{ color: '#a23916' }}></i><Badge>{productCount?.length}</Badge>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    )
}

export default Header