import { useEffect, useState } from "react";


const API = 'http://localhost:3000/api/eventos'

const Tienda1 = () => {

  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  const getDatos = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setDatos(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    getDatos();
  }, []);
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Cargando Personajes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h4>Error al cargar los Personajes</h4>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div id="main"><div id="main">
      {/* One */}
      <section className="wrapper style1">
        <div className="inner">
          <header className="align-center">
            <h2>Eventos</h2>
            <p>Compra tus boletos ahora!</p>
            <p>Eventos disponibles: {datos.length}</p>
          </header>
          <div className="row">
            {datos.map((item) => (
              <div key={item.ideventos} className="col-sm-6 col-md-4 col-lg-3 mb-4"><div>
                <div className="card h-100">
                  <div className="card-header p-0">
                    <img src="/public/images/pic05.jpg" className="card-img-top" alt="" style={{
                      height: "350px",
                      objectFit: "cover",
                      width: "100%",
                      objectPosition: "top",
                    }} />
                  </div>
                  <div className="card-body text-center">
                    <p className="card-title fw-bold fs-4">{item.nombre}</p>
                    <p><b>Precio:</b> {item.precio}<br />
                      <b>Ubicacion</b> {item.ubicacion}<br />
                      <b>Fecha</b> {item.fecha}</p>
                  </div>
                  <div className="card-footer text-center">
                    <button href="#" className="btn btn-outline-danger btn-lg mx-2" data-toggle="modal" data-target="#exampleModal">Comprar</button>
                  </div>
                </div>

              </div>

                <div className="modal fade" id="exampleModal" tabIndex={-1} role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
                  <div className="modal-dialog" role="document">
                    <div className="modal-content">
                      <div className="modal-header">
                        <h5 className="modal-title" id="exampleModalLabel">Modal title</h5>
                        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                          <span aria-hidden="true">×</span>
                        </button>
                      </div>
                      <div className="modal-body">
                        ...
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
                        <button type="button" className="btn btn-primary">Save changes</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            ))}




          </div>
        </div>
      </section>
    </div>
    </div>





  )
}

export default Tienda1

{/*                 <p className="m-0 bg-black">
                  <img src="/public/images/pic01.jpg" alt="" style={{
                      height: "350px",
                      objectFit: "cover",
                      width: "100%",
                      objectPosition: "top",
                    }}/>
                    <div className="text-center">
                  <img src="/public/images/qr.jpg" alt=""  style={{
                      height: "150px",
                      objectFit: "cover",
                      width: "20%",
                      objectPosition: "top",
                    }}/></div>
                    <div className="text-center fs-1 ">ESCANEA EL CODIGO QR</div> */}