"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          interest: formData.get("interest"),
          message: formData.get("message"),
        }),
      });

      const data = (await response.json()) as { message: string };

      if (!response.ok) {
        throw new Error(data.message);
      }

      setState("success");
      setMessage(data.message);
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error ? error.message : "Não foi possível enviar a solicitação.",
      );
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Nome
          <input
            required
            name="name"
            className="rounded-2xl border bg-white px-4 py-3 outline-none transition focus:border-brand"
            placeholder="Seu nome"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground">
          E-mail
          <input
            required
            type="email"
            name="email"
            className="rounded-2xl border bg-white px-4 py-3 outline-none transition focus:border-brand"
            placeholder="voce@empresa.com"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Telefone
          <input
            required
            name="phone"
            className="rounded-2xl border bg-white px-4 py-3 outline-none transition focus:border-brand"
            placeholder="(00) 00000-0000"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Interesse principal
          <select
            required
            name="interest"
            className="rounded-2xl border bg-white px-4 py-3 outline-none transition focus:border-brand"
            defaultValue=""
          >
            <option value="" disabled>
              Selecione
            </option>
            <option value="Prefeituras e secretarias">Prefeituras e secretarias</option>
            <option value="Escolas e redes de ensino">Escolas e redes de ensino</option>
            <option value="Empresas parceiras">Empresas parceiras</option>
            <option value="Doacao e apoio institucional">Doação e apoio institucional</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium text-foreground">
        Como podemos ajudar?
        <textarea
          required
          name="message"
          rows={5}
          className="rounded-[1.5rem] border bg-white px-4 py-3 outline-none transition focus:border-brand"
          placeholder="Conte seu objetivo, cidade e contexto da operação."
        />
      </label>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          disabled={state === "loading"}
          className="inline-flex items-center justify-center rounded-full bg-brand-strong px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "loading" ? "Enviando..." : "Solicitar atendimento"}
        </button>
        <p className="text-sm text-muted">
          Resposta em até 1 dia útil para projetos, parcerias e implantações.
        </p>
      </div>
      {message ? (
        <p
          className={
            state === "success"
              ? "text-sm font-medium text-brand-strong"
              : "text-sm font-medium text-red-700"
          }
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
