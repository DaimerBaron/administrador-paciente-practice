import { useForm } from "react-hook-form";
import { FormPatient } from "../types";
import ErrorMessage from "./ErrorMessage";
import "../index.css"

export default function PatientForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormPatient>();

  const onSubmit = (data: FormPatient) => {
    console.log(data);
    reset();
  };

  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
      <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

      <p className="text-lg mt-5 text-center mb-10">
        Añade Pacientes y {""}
        <span className="text-indigo-600 font-bold">Administralos</span>
      </p>

      <form
        className="bg-white shadow-md rounded-lg py-6 px-5 mb-10"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="mb-10 relative">
          <label htmlFor="name" className="text-sm uppercase font-bold">
            Paciente
          </label>
          <input
            id="name"
            className={`input-default ${
              errors.name && "border-red-500! "
            }`}
            type="text"
            placeholder="Nombre del Paciente"
            {...register("name", {
              required: {
                value: true,
                message: "Este campo es obligatorio",
              },
            })}
          />
          {errors.name && (
            <ErrorMessage>{errors.name?.message}</ErrorMessage>
          )}
        </div>

        <div className="mb-10">
          <label htmlFor="caretaker" className="text-sm uppercase font-bold">
            Propietario
          </label>
          <input
            id="caretaker"
            className={`input-default  ${
              errors.caretaker && "border-red-500!"
            }`}
            type="text"
            placeholder="Nombre del Propietario"
            {...register("caretaker",{required: "Este campo es obligatorio"})}
          />
          {errors.caretaker && (
            <ErrorMessage>{errors.caretaker?.message}</ErrorMessage>
          )}
        </div>

        <div className="mb-10">
          <label htmlFor="email" className="text-sm uppercase font-bold">
            Email
          </label>
          <input
            id="email"
            className={`input-default  ${
              errors.email && "border-red-500! "
            }`}
            type="email"
            placeholder="Email de Registro"
            {...register("email", {
              required: "Este campo es obligatorio",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Email no válido", 
              },
            })}
          />
          {errors.email && (
            <ErrorMessage>{errors.email?.message}</ErrorMessage>
          )}
        </div>

        <div className="mb-10">
          <label htmlFor="date" className="text-sm uppercase font-bold">
            Fecha Alta
          </label>
          <input
            id="date"
            className={`input-default  ${
              errors.date && "outline-red-500!"
            }`}
            type="date"
            {...register("date",{ required: "Este campo es obligatorio" })}
          />
          {errors.date && (
            <ErrorMessage>{errors.date?.message}</ErrorMessage>
          )}
        </div>

        <div className="mb-10">
          <label htmlFor="symptoms" className="text-sm uppercase font-bold">
            Síntomas
          </label>
          <textarea
            id="symptoms"
            className={`input-default  ${
              errors.symptoms && "outline-red-500!"
            }`}
            placeholder="Síntomas del paciente"
            {...register("symptoms")}
            
          >

          </textarea>
          {errors.symptoms && (
            <ErrorMessage>{errors.symptoms?.message}</ErrorMessage>
          )}
        </div>

        <input
          type="submit"
          className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
          value="Guardar Paciente"
        />
      </form>
    </div>
  );
}
