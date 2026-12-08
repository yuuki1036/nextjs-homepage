export type TSpec = {
  [key: string]: string;
};

export enum TForm {
  Initial,
  Loading,
  Success,
  Error
}

export type TFormState = {
  state: TForm;
  message?: string;
};
