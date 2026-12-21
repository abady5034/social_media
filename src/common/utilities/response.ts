import { ResponseType } from "../types/index";

export const response = ({
  res,
  status = 200,
  message = "Done",
  data = null,
}: ResponseType) => {
  res.status(status).json({ message, data });
};
