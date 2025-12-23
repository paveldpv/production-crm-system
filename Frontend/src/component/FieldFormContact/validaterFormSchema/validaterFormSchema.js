import * as Yup from "yup";

export const validaterFormSchema = Yup.object().shape({
  payment: Yup.object().shape({
    value: Yup.number()
      .typeError(`цена должна быть ЧИСЛОМ`)
      .min(1000, `цена должна быть более 1000р`)
      .required(`заполните цену`),
  }),
  service: Yup.array().of(
    Yup.object().shape({
      value: Yup.string().required(`обязательное поле`),
    })
  ),

  technicalSpecification: Yup.object().shape({
   params:Yup.array().of(
      Yup.object().shape({
        value: Yup.string().nullable(),
        description:Yup.string().nullable()
      })
    ),
  }),

 
  sparePath: Yup.array().of(
    Yup.object().shape({
      amount: Yup.number().nullable().typeError(`только число`),
    })
  ),
});
