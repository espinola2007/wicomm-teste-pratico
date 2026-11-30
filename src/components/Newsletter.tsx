
import { useState } from 'react'
import type { FormEvent } from 'react'
import './Newsletter.css'

export default function Newsletter() {
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setMessage(
      'Formulário validado! Cadastro demonstrativo, sem envio de dados.'
    )
  }

  return (
    <section className="newsletter-section">
      <div className="newsletter-banner container">
        <div className="newsletter-content">
          <h2>
            Aceita receber nossas ofertas e conteúdos exclusivos?
          </h2>

          <p>
            Saiba também das promoções em primeira mão
          </p>

          <form
            className="newsletter-form"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="name"
              placeholder="Nome"
              aria-label="Nome"
              autoComplete="given-name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Digite seu e-mail"
              aria-label="E-mail"
              autoComplete="email"
              required
            />

            <button type="submit">
              CADASTRAR
            </button>
          </form>

          <p className="newsletter-message" role="status">
            {message}
          </p>
        </div>
      </div>
    </section>
  )
}
