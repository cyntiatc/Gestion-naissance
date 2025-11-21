import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import type { Declaration } from "@/type/Declaration";
import { create } from "@/service";
import { useState } from "react";
import { Link } from "react-router";

const REQUIRED_FIELD = "ce champ est requis";
const schema = yup
  .object({
    comment: yup.string().required(REQUIRED_FIELD),
    status: yup.string().required(REQUIRED_FIELD).default("NEW"),
    registered: yup
      .string()
      .required(REQUIRED_FIELD)
      .default(`${new Date().toLocaleString()}`),
    company: yup.object({
      name: yup.string().required(REQUIRED_FIELD),
      address: yup.string().required(REQUIRED_FIELD),
    }),
    child: yup.object({
      gender: yup.string().required(REQUIRED_FIELD),
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      birthDate: yup.string().required(REQUIRED_FIELD),
      birthTime: yup.string().required(REQUIRED_FIELD),
    }),
    firstParent: yup.object({
      gender: yup.string().required(REQUIRED_FIELD),
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      phone: yup.string().required(REQUIRED_FIELD),
      email: yup.string().required(REQUIRED_FIELD),
    }),
    secondParent: yup.object({
      gender: yup.string().required(REQUIRED_FIELD),
      firstName: yup.string().required(REQUIRED_FIELD),
      lastName: yup.string().required(REQUIRED_FIELD),
      phone: yup.string().required(REQUIRED_FIELD),
      email: yup.string().required(REQUIRED_FIELD),
    }),
  })
  .required();

function DeclarationEdit() {
  //sert à lier chaque champ du formulaire à React Hook Form (pour suivre sa valeur, vérifier les erreurs, etc.)
  //handleSubmit permet de recuperer les données une fois qu'on va cliquer pour soumettre le formulaire
  //watch permet de consulter un champ lorsqu'il est mis à jour
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Declaration>({
    resolver: yupResolver(schema),
  });
  const [display, setDisplay] = useState("FORM");

  const onSubmit: SubmitHandler<Declaration> = async (data) => {
    const response = await create("declarations", data);
    const { status } = response; // ici on recupère le statut pour q'une fois que la requete s'est bien passée on redirige l'utilisateur sur la page declaration pour qu'il puisse revoir toutes ses declarations
    if (status === 201) {
      reset(); //reset permet de reinitialiser le formulaire
      setDisplay("SUCCESS");
    }
  };
  return (
    <article className="bg-white shadow-md rounded-md w-1/2 mx-auto p-4 ">
      {/* si mon diplay c'est un form on   affiche le formulaire*/}
      {display === "FORM" ? (
        <>
          <h1 className="mb-2 text-xl font-extrabold">
            Déclarer une naissance
          </h1>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/*Enfant*/}
            <h3 className="border-b border-gray-900">
              Information sur l'Enfant
            </h3>
            <div className="form-field">
              <label htmlFor="child-gender">Civilité</label>
              <select {...register("child.gender")} id="child-gender">
                <option value="">Sélectionner</option>
                <option value="MR">Monsieur</option>
                <option value="MS">Madame</option>
                <option value="MRS">Mademoiselle</option>
              </select>
              <p className="text-red-600">{errors.child?.gender?.message}</p>
            </div>
            <div className="form-field">
              <label htmlFor="child-firstname">Prénom</label>
              <input
                type="text"
                id="child-firstname"
                placeholder="Prénom de l'enfant"
                {...register("child.firstName")}
              />

              <p className="text-red-600">{errors.child?.firstName?.message}</p>
            </div>
            <div className="form-field">
              <label htmlFor="child-lastName">Nom</label>
              <input
                type="text"
                id="child-lastName"
                placeholder="Nom de l'enfant"
                {...register("child.lastName")}
              />

              <p className="text-red-600">{errors.child?.lastName?.message}</p>
            </div>
            <div className="form-field">
              <label htmlFor="child-birthDate">
                Date et heure de naissance
              </label>
              <div className=" flex justify-between items-center gap-2">
                <input
                  type="date"
                  id="child-birthDate"
                  placeholder="Date de naissance"
                  {...register("child.birthDate")}
                />
                <input
                  type="time"
                  id="child-birthDate"
                  placeholder="Heure de naissance"
                  {...register("child.birthTime")}
                />
              </div>

              <p className="text-red-600">{errors.child?.birthDate?.message}</p>

              <p className="text-red-600">{errors.child?.birthTime?.message}</p>
            </div>
            {/*Parent 1*/}
            <h3 className="border-b border-gray-900 mt-5">
              Information sur le premier parent
            </h3>
            <div className="form-field">
              <label htmlFor="firstParent-gender">Civilité</label>
              <select
                {...register("firstParent.gender")}
                id="firstParent-gender"
              >
                <option value="">Sélectionner</option>
                <option value="MR">Monsieur</option>
                <option value="MS">Madame</option>
                <option value="MRS">Mademoiselle</option>
              </select>
              <p className="text-red-600">
                {errors.firstParent?.gender?.message}
              </p>
            </div>
            <div className="form-field">
              <label htmlFor="firstParent-firstname">Prénom</label>
              <input
                type="text"
                id="firstParent-firstname"
                placeholder="Prénom du parent"
                {...register("firstParent.firstName")}
              />

              <p className="text-red-600">
                {errors.firstParent?.firstName?.message}
              </p>
            </div>
            <div className="form-field">
              <label htmlFor="firstParent-lastName">Nom</label>
              <input
                type="text"
                id="firstParent-lastName"
                placeholder="Nom du parent"
                {...register("firstParent.lastName")}
              />

              <p className="text-red-600">
                {errors.firstParent?.lastName?.message}
              </p>
            </div>

            <div className="form-field">
              <label htmlFor="firstParent-email">email</label>
              <input
                type="text"
                id="firstParent-email"
                placeholder="email du parent"
                {...register("firstParent.email")}
              />

              <p className="text-red-600">
                {errors.firstParent?.email?.message}
              </p>
            </div>
            <div className="form-field">
              <label htmlFor="firstParent-phone">téléphone</label>
              <input
                type="text"
                id="firstParent-phone"
                placeholder="téléphone du parent"
                {...register("firstParent.phone")}
              />

              <p className="text-red-600">
                {errors.firstParent?.phone?.message}
              </p>
            </div>

            {/*Parent 2*/}
            <h3 className="border-b border-gray-900 mt-5">
              Information sur le second parent
            </h3>
            <div className="form-field">
              <label htmlFor="secondParent-gender">Civilité</label>
              <select
                {...register("secondParent.gender")}
                id="secondParent-gender"
              >
                <option value="">Sélectionner</option>
                <option value="MR">Monsieur</option>
                <option value="MS">Madame</option>
                <option value="MRS">Mademoiselle</option>
              </select>
              <p className="text-red-600">
                {errors.secondParent?.gender?.message}
              </p>
            </div>
            <div className="form-field">
              <label htmlFor="secondParent-firstname">Prénom</label>
              <input
                type="text"
                id="secondParent-firstname"
                placeholder="Prénom du parent"
                {...register("secondParent.firstName")}
              />

              <p className="text-red-600">
                {errors.secondParent?.firstName?.message}
              </p>
            </div>
            <div className="form-field">
              <label htmlFor="secondParent-lastName">Nom</label>
              <input
                type="text"
                id="secondParent-lastName"
                placeholder="Nom du parent"
                {...register("secondParent.lastName")}
              />

              <p className="text-red-600">
                {errors.secondParent?.lastName?.message}
              </p>
            </div>
            <div className="form-field">
              <label htmlFor="secondParent-email">email</label>
              <input
                type="text"
                id="secondParent-email"
                placeholder="email du parent"
                {...register("secondParent.email")}
              />

              <p className="text-red-600">
                {errors.secondParent?.email?.message}
              </p>
            </div>
            <div className="form-field">
              <label htmlFor="secondParent-phone">téléphone</label>
              <input
                type="text"
                id="secondParent-phone"
                placeholder="téléphone du parent"
                {...register("secondParent.phone")}
              />

              <p className="text-red-600">
                {errors.secondParent?.phone?.message}
              </p>
            </div>

            {/*Hopital 2*/}
            <h3 className="border-b border-gray-900 mt-5">
              Informations sur le lieu de naissance
            </h3>
            <div className="form-field">
              <label htmlFor="company-name">Nom de l'établissement</label>
              <input
                type="text"
                id="company-name"
                placeholder="Nom de l'établissement"
                {...register("company.name")}
              />

              <p className="text-red-600">{errors.company?.name?.message}</p>
            </div>
            <div className="form-field">
              <label htmlFor="company-address">
                Address de l'établissement
              </label>
              <input
                type="text"
                id="company-address"
                placeholder="adresse de l'établissement"
                {...register("company.address")}
              />

              <p className="text-red-600">{errors.company?.address?.message}</p>
            </div>
            <div className="form-field">
              <label htmlFor="company-address">
                Avez vous des informations complémentaire à nous transmettre
              </label>
              <textarea
                id="comment"
                placeholder=" Avez vous des informations complémentaire à nous transmettre"
                {...register("comment")}
              ></textarea>

              <p className="text-red-600">{errors.comment?.message}</p>
            </div>

            <button type="submit">Enregistrer</button>
          </form>
        </>
      ) : null}

      {/* si mon diplay c'est un SUCCESSS on affiche le message de validation*/}
      {display === "SUCCESS" ? (
        <article className="bg-white px-10 py-10 text-center">
          <h1 className="text-3xl mb-6">
            Votre naissance a bien été enregistrée
          </h1>
          <Link
            to={"/private/declarations"}
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md hover:bg-blue-600 hover:text-white"
          >
            Afficher les déclarations
          </Link>
        </article>
      ) : null}
    </article>
  );
}

export default DeclarationEdit;
