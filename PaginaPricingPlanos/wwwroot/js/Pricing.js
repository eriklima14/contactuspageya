const Contact = () => {
    return (
        <div>

            {/* Hero / Form Section */}
            <div
                className="page py-5"
                style={{
                    background: "linear-gradient(180deg, #f4f6fb 0%, #ffffff 100%)",
                    minHeight: "60vh"
                }}
            >
                <div className="container">
                    <div className="row align-items-start">

                        {/* Left text + info blocks */}
                        <div className="col-md-8 pe-md-5 mb-4 mb-md-0">
                            <h2 className="fw-bold mb-5 text-dark">
                                Estamos aqui para ajudar
                            </h2>
                            <p className="text-muted fs-5 mb-4" style={{ lineHeight: 1.7 }}>
                                Tem alguma dúvida, questão técnica ou encontrou algum problema?
                                A nossa equipa de suporte está disponível para garantir que
                                tudo funcione da melhor forma para si.
                            </p>
                            <p className="text-muted fs-5 mb-5" style={{ lineHeight: 1.7 }}>
                                Envie-nos uma mensagem detalhada e responderemos o mais rápido possível.
                            </p>

                            {/* Info blocks abaixo do texto */}
                            <div className="row">

                                <div className="col-md-4 mb-5 d-flex align-items-start">
                                    <i className="bi bi-lightning-charge-fill text-primary fs-2 me-3"></i>
                                    <div>
                                        <h6 className="fw-bold mb-2">Resposta Rápida</h6>
                                        <p className="text-muted small mb-0" style={{ lineHeight: 1.6 }}>
                                            Respondemos normalmente em menos de 24h úteis.
                                        </p>
                                    </div>
                                </div>

                                <div className="col-md-4 mb-5 d-flex align-items-start">
                                    <i className="bi bi-tools text-primary fs-2 me-3"></i>
                                    <div>
                                        <h6 className="fw-bold mb-2">Suporte Técnico</h6>
                                        <p className="text-muted small mb-0" style={{ lineHeight: 1.6 }}>
                                            Ajudamos com erros, dificuldades e dúvidas técnicas.
                                        </p>
                                    </div>
                                </div>

                                <div className="col-md-4 mb-5 d-flex align-items-start">
                                    <i className="bi bi-headset text-primary fs-2 me-3"></i>
                                    <div>
                                        <h6 className="fw-bold mb-2">Acompanhamento</h6>
                                        <p className="text-muted small mb-0" style={{ lineHeight: 1.6 }}>
                                            Garantimos acompanhamento até a resolução completa.
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Right form */}
                        <div className="col-md-4">
                            <div className="p-4 bg-white rounded-4 shadow-sm border-top border-4 border-primary contact-card">

                                <h6 className="fw-bold mb-4 text-center">
                                    Envie a sua mensagem
                                </h6>

                                <form>

                                    <div className="row">
                                        <div className="col-6 mb-3">
                                            <label className="form-label fw-semibold">Nome</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Digite o seu nome"
                                            />
                                        </div>

                                        <div className="col-6 mb-3">
                                            <label className="form-label fw-semibold">Sobrenome</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Digite o seu sobrenome"
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="exemplo@email.com"
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Empresa (opcional)</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Digite o nome da sua empresa"
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">Mensagem</label>
                                        <textarea
                                            className="form-control"
                                            rows="3"
                                            placeholder="Escreva aqui a sua mensagem..."
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100 fw-semibold"
                                    >
                                        Enviar
                                    </button>

                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="py-4 text-center text-white" style={{ backgroundColor: "#1f2d3d" }}>
                <small>© 2026 BrightLoop Tech. Todos os direitos reservados.</small>
            </div>

            {/* Styles */}
            <style>{`
                .contact-card {
                    transition: .3s ease;
                }
                .contact-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 35px rgba(0,0,0,0.12);
                }
                .form-control {
                    border-radius: 8px;
                    padding: .65rem .9rem;
                }
                .form-control:focus {
                    box-shadow: 0 0 0 .2rem rgba(13,110,253,.15);
                    border-color: #0d6efd;
                }
                .btn-primary {
                    transition: .3s ease;
                }
                .btn-primary:hover {
                    background-color: #0b5ed7;
                }
            `}</style>

        </div>
    );
};

const App = () => <Contact />;

ReactDOM
    .createRoot(document.getElementById("react-root"))
    .render(<App />);