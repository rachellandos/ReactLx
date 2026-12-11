// import { useNavigate } from "react-router-dom";

// export default function PlaceForm() {
//     const navigate = useNavigate();

//     async function registerPlace(event) {
//         event.preventDefault();

//         //recebemos os dados do form
//         const formData = new FormData(event.target);

//         // //fazemos as validações de frontend
//         // if (formData.get("password") !== formData.get("passwordConfirmation")) {
//         //     setPassMatch(false);
//         //     return;
//         // }

//         //enviamos para a api para registar no servidor
//         //criar o objecto
//         const place = {
//             id: formData.get("id"),
//             title: formData.get("title"),
//             lat: formData.get("lat"),
//             lon: formData.get("lon"),
//         };


//         //pedido à api
//         try {
//             const response = await fetch("http://localhost:3000/signup", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(place),
//             });

//             if (!response.ok) {
//                 throw new Error("Falha no registo");
//             }

//             onPlaceAdded(place); // avisa o Holidays
//             form.reset();        // limpa o formulário
//             form.closest("dialog").querySelector(".btn-close").click(); // fecha a janela
//         } catch (error) {
//             console.error(error.message);
//             // opcional: mostrar erro ao utilizador com um useState
//         }
//     }

//     return (

//         <div>
//             <button type="button" className="btn-solid theme-accent" data-bs-toggle="dialog" data-bs-target="#exampleDialog">
//                 Adicionar Lugar
//             </button>
//             <dialog className="dialog" id="exampleDialog" aria-labelledby="exampleDialogLabel">
//                 <div className="dialog-header">
//                     <h1 className="dialog-title" id="exampleDialogLabel">Novo Lugar</h1>
//                     <button type="button" className="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
//                 </div>
//                 <div className="dialog-body">
//                     <form onSubmit={registerPlace}>
//                         <div className="mb-5">
//                             <label htmlFor="exampleInputName1" className="form-label">
//                                 ID
//                             </label>
//                             <input
//                                 name="id"
//                                 type="text"
//                                 className="form-control"
//                                 id="id"
//                             />
//                             <label htmlFor="exampleInputEmail1" className="form-label">
//                                 Titulo
//                             </label>
//                             <input
//                                 name="title"
//                                 type="text"
//                                 className="form-control"
//                                 id="exampleInputEmail1"
//                                 aria-describedby="emailHelp"
//                             />
//                         </div>
//                         <div className="mb-5">
//                             <label htmlFor="exampleInputPassword1" className="form-label">
//                                 Latitude
//                             </label>
//                             <input
//                                 name="lat"
//                                 type="text"
//                                 className="form-control"
//                                 id="exampleInputPassword1"
//                             />
//                         </div>
//                         <div className="mb-5">
//                             <label htmlFor="exampleInputPassword2" className="form-label">
//                                 Longitude
//                             </label>
//                             <input
//                                 name="lon"
//                                 type="text"
//                                 className="form-control"
//                                 id="exampleInputPassword2"
//                             />
//                         </div>
//                         <button type="submit" className="btn-solid theme-primary">
//                             Submit
//                         </button>
//                     </form>
//                 </div>
//             </dialog>
//         </div>
//     );
// }