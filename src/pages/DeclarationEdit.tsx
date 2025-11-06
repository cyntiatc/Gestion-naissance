import type { Profile } from "@/type/Profile";
import { useForm, type SubmitHandler } from "react-hook-form";

function DeclarationEdit() {
  //sert à lier chaque champ du formulaire à React Hook Form (pour suivre sa valeur, vérifier les erreurs, etc.)
  //handleSubmit permet de recuperer les données une fois qu'on va cliquer pour soumettre le formulaire
  //watch permet de consulter un champ lorsqu'il est mis à jour
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Profile>();
  const onSubmit: SubmitHandler<Profile> = (data) => console.log(data);
  return (
    <article className="bg-white shadow-md rounded-md w-1/2 mx-auto p-4 ">
      <h1 className="mb-2 text-xl font-extrabold">Déclarer une naissance</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h3 className="border-b border-gray-900">Information sur l'Enfant</h3>
        <div className="form-field">
          <label htmlFor="child-firstname">Prénom</label>
          <input
            type="text"
            id="child-firstname"
            placeholder="Prénom de l'enfant"
            {...register("firstName", { required: true })}
          />
          {errors.firstName && (
            <p className="text-red-600">Ce champ est requis</p>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="child-lastName">Nom</label>
          <input
            type="text"
            id="child-lastName"
            placeholder="Nom de l'enfant"
            {...register("lastName", { required: true })}
          />
          {errors.lastName && (
            <p className="text-red-600">Ce champ est requis</p>
          )}
        </div>
        <div className="form-field">
          <label htmlFor="child-birthDate">Date et heure de naissance</label>
          <div className=" flex justify-between items-center gap-2">
            <input
              type="date"
              id="child-birthDate"
              placeholder="Date de naissance"
              {...register("birthDate", { required: true })}
            />
            <input
              type="time"
              id="child-birthDate"
              placeholder="Heure de naissance"
              {...register("birthTime", { required: true })}
            />
          </div>
          {errors.birthDate && (
            <p className="text-red-600">La date de naissance est requise</p>
          )}
          {errors.birthTime && (
            <p className="text-red-600">L'heure de naissance est requise</p>
          )}
        </div>
        <button type="submit">Enregistrer</button>
      </form>
    </article>
  );
}

export default DeclarationEdit;
