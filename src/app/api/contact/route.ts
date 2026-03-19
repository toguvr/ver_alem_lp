import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  email?: string;
  phone?: string;
  interest?: string;
  message?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const body = (await request.json()) as LeadPayload;
  const payload = {
    name: body.name?.trim() ?? "",
    email: body.email?.trim() ?? "",
    phone: body.phone?.trim() ?? "",
    interest: body.interest?.trim() ?? "",
    message: body.message?.trim() ?? "",
  };

  if (
    !payload.name ||
    !payload.email ||
    !payload.phone ||
    !payload.interest ||
    !payload.message
  ) {
    return NextResponse.json(
      { message: "Preencha todos os campos obrigatórios." },
      { status: 400 },
    );
  }

  if (!isValidEmail(payload.email)) {
    return NextResponse.json(
      { message: "Informe um e-mail válido." },
      { status: 400 },
    );
  }

  console.log("Novo lead Ver Além", payload);

  return NextResponse.json({
    message:
      "Solicitação enviada com sucesso. Nossa equipe entrará em contato em breve.",
  });
}
