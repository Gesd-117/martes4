import React from 'react'
import { Link } from 'react-router-dom'

const navbar = () => {
    return (
        <div>
            <title>Boletos</title>
            <meta charSet="utf-8" />
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <link rel="stylesheet" href="css/main.css" />

            <header id="header">
                <h1><Link to={"/home"} href="#">Tienda <span>Boletos</span></Link></h1>

                <button class="" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions">Menu</button>

                <div class="offcanvas offcanvas-end" data-bs-scroll="true" tabindex="-1" id="offcanvasWithBothOptions" aria-labelledby="offcanvasWithBothOptionsLabel">
                    <div class="offcanvas-header">
                        <h5 class="offcanvas-title" id="offcanvasWithBothOptionsLabel"></h5>
                        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                    </div>
                    <div class="offcanvas-body">
                        <hr/>
                        <p className='text-start fs-4'><Link to={"/home"} href="index.html">Home</Link></p>
                        <hr/>
                        <p className='text-start fs-4'><Link to={"/tienda"} href="tienda.html">Tienda</Link></p>
                        <hr/>
                    </div>
                </div>

            </header>



        </div>

    )
}

export default navbar