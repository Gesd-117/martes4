import React from 'react'

const Main1 = () => {
    return (
        <div id="main">
            {/* One */}
            <section className="wrapper style1">
                <div className="inner">
                    <header className="align-center">
                        <h2>Nam eu nisi non ante sodale</h2>
                        <p>Cras sagittis turpis sit amet est tempus, sit amet consectetur purus tincidunt.</p>
                    </header>
                    {/* 2 Column Video Section */}
                    <div className="flex flex-2">
                        <div className="video col">
                            <div className="image fit">
                                <img src="images/pic07.jpg" alt='img' />
                                <div className="arrow">
                                    <div className="icon fa-play" />
                                </div>
                            </div>
                            <p className="caption">
                                Pellentesque at nunc vitae urna suscipit mollis nec in arcu
                            </p>
                            <a href="generic.html" className="link"><span>Click Me</span></a>
                        </div>
                        <div className="video col">
                            <div className="image fit">
                                <img src="images/pic08.jpg" alt='' />
                                <div className="arrow">
                                    <div className="icon fa-play" />
                                </div>
                            </div>
                            <p className="caption">
                                Morbi mattis ligula ut eros ipsum aliquam iaculis dictum suscipit
                            </p>
                            <a href="generic.html" className="link"><span>Click Me</span></a>
                        </div>
                    </div>
                </div>
            </section>
            {/* Two */}
            <section className="wrapper style2">
                <div className="inner">
                    <header>
                        <h2>Etiam veroeros lorem</h2>
                        <p>Fusce fringilla enim sit amet lectus sollicitudin, eu tincidunt odio semper.</p>
                    </header>
                    {/* Tabbed Video Section */}
                    <div className="flex flex-tabs">
                        <ul className="tab-list">
                            <li><a data-tab="tab-1">Duis vestibulum tellus</a></li>
                            <li><a data-tab="tab-2">Quam tempus sodales ipsum</a></li>
                            <li><a data-tab="tab-3">Donec faucibus risus cursus</a></li>
                        </ul>
                        <div className="tabs">
                            {/* Tab 1 */}
                            <div className="tab tab-1 flex flex-3 active">
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic01.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic02.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic03.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic04.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic05.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic06.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                            </div>
                            {/* Tab 2 */}
                            <div className="tab tab-2 flex flex-3">
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic06.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic05.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic04.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic03.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic02.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic01.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                            </div>
                            {/* Tab 3 */}
                            <div className="tab tab-3 flex flex-3">
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic03.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic02.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic01.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic06.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic05.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                                {/* Video Thumbnail */}
                                <div className="video col">
                                    <div className="image fit">
                                        <img src="images/pic04.jpg" alt='' />
                                        <div className="arrow">
                                            <div className="icon fa-play" />
                                        </div>
                                    </div>
                                    <a href="generic.html" className="link"><span>Click Me</span></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Three */}
            <section className="wrapper ">
                <div className="inner">
                    <header className="align-center">
                        <h2>Aliquam ipsum purus dolor</h2>
                        <p>Cras sagittis turpis sit amet est tempus, sit amet consectetur purus tincidunt.</p>
                    </header>
                    {/* 3 Column Video Section */}
                    <div className="flex flex-3">
                        <div className="video col">
                            <div className="image fit">
                                <img src="images/pic09.jpg" alt='' />
                                <div className="arrow">
                                    <div className="icon fa-play" />
                                </div>
                            </div>
                            <p className="caption">
                                Cras eget lacus sed mauris scelerisque tincidunt
                            </p>
                            <a href="generic.html" className="link"><span>Click Me</span></a>
                        </div>
                        <div className="video col">
                            <div className="image fit">
                                <img src="images/pic10.jpg" alt='' />
                                <div className="arrow">
                                    <div className="icon fa-play" />
                                </div>
                            </div>
                            <p className="caption">
                                Vivamus vulputate lacus non massa auctor lobortis
                            </p>
                            <a href="generic.html" className="link"><span>Click Me</span></a>
                        </div>
                        <div className="video col">
                            <div className="image fit">
                                <img src="images/pic11.jpg" alt='' />
                                <div className="arrow">
                                    <div className="icon fa-play" />
                                </div>
                            </div>
                            <p className="caption">
                                Nam eu nisi non ante sodales interdum a vitae neque
                            </p>
                            <a href="generic.html" className="link"><span>Click Me</span></a>
                        </div>
                    </div>
                </div>
            </section>
        </div>

    )
}

export default Main1