import { useState } from "react";
import { jsPDF } from "jspdf";

export default function App() {
  const [cliente, setCliente] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [presupuesto, setPresupuesto] = useState("");

  const generarPresupuesto = () => {
    const subtotal = 1200;
    const iva = subtotal * 0.21;
    const total = subtotal + iva;

    const numero =
      "PRES-" + Math.floor(Math.random() * 10000);

    const fecha = new Date().toLocaleDateString("es-ES");

    setPresupuesto(`
PRESUPUESTO PROFESIONAL

Número: ${numero}
Fecha: ${fecha}

Cliente: ${cliente}

Trabajo solicitado:
${descripcion}

Subtotal: ${subtotal.toFixed(2)}€
IVA: ${iva.toFixed(2)}€
TOTAL: ${total.toFixed(2)}€
`);
  };

  const copiarPresupuesto = () => {
    navigator.clipboard.writeText(presupuesto);
    alert("Presupuesto copiado");
  };

  const descargarPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("PRESUPUESTIA", 20, 20);

    doc.setFontSize(11);

    const lineas = doc.splitTextToSize(
      presupuesto,
      170
    );

    doc.text(lineas, 20, 35);

    doc.save(
      `presupuesto-${
        cliente || "cliente"
      }.pdf`
    );
  };

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        fontFamily:
          "Inter, Arial, sans-serif",
      }}
    >
      {/* HERO */}

      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "80px 20px 60px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "56px",
            marginBottom: "20px",
            color: "#0f172a",
          }}
        >
          PresupuestIA
        </h1>

        <p
          style={{
            fontSize: "32px",
            fontWeight: "600",
            color: "#1e293b",
            marginBottom: "20px",
          }}
        >
          Genera presupuestos
          profesionales en menos de
          30 segundos
        </p>

        <p
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            color: "#64748b",
            fontSize: "18px",
            lineHeight: "30px",
          }}
        >
          Describe el trabajo,
          genera un presupuesto
          profesional y descárgalo
          en PDF listo para enviar.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <span>✅ PDF automático</span>
          <span>✅ Sin Excel</span>
          <span>✅ Sin Word</span>
          <span>✅ Menos de 1 minuto</span>
        </div>
      </section>

      {/* FORMULARIO */}

      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 20px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "35px",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              marginBottom: "10px",
            }}
          >
            Crea tu presupuesto
          </h2>

          <p
            style={{
              color: "#64748b",
              marginBottom: "25px",
            }}
          >
            Introduce los datos y
            genera un presupuesto
            profesional.
          </p>

          <input
            type="text"
            placeholder="Nombre del cliente"
            value={cliente}
            onChange={(e) =>
              setCliente(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "12px",
              border:
                "1px solid #cbd5e1",
              marginBottom: "20px",
              boxSizing:
                "border-box",
            }}
          />

          <textarea
            value={descripcion}
            onChange={(e) =>
              setDescripcion(
                e.target.value
              )
            }
            placeholder={`Ejemplo:

Instalación eléctrica completa en una vivienda de 90m².

Cambio de cuadro eléctrico.

8 enchufes nuevos.

4 puntos de luz LED.`}
            style={{
              width: "100%",
              height: "220px",
              padding: "16px",
              borderRadius: "12px",
              border:
                "1px solid #cbd5e1",
              boxSizing:
                "border-box",
            }}
          />

          <button
            onClick={
              generarPresupuesto
            }
            style={{
              width: "100%",
              marginTop: "20px",
              padding: "18px",
              background:
                "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "12px",
              fontSize: "18px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            ⚡ GENERAR PRESUPUESTO
          </button>
        </div>
      </section>

      {/* RESULTADO */}

      {presupuesto && (
        <section
          style={{
            maxWidth: "900px",
            margin:
              "40px auto 0 auto",
            padding: "0 20px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "24px",
              padding: "35px",
              boxShadow:
                "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            <h2>
              Presupuesto generado
            </h2>

            <pre
              style={{
                whiteSpace:
                  "pre-wrap",
                fontFamily:
                  "inherit",
                lineHeight:
                  "1.8",
              }}
            >
              {presupuesto}
            </pre>

            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "20px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={
                  copiarPresupuesto
                }
                style={{
                  background:
                    "#16a34a",
                  color: "white",
                  border: "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "12px",
                  cursor: "pointer",
                }}
              >
                📋 Copiar
              </button>

              <button
                onClick={
                  descargarPDF
                }
                style={{
                  background:
                    "#dc2626",
                  color: "white",
                  border: "none",
                  padding:
                    "12px 20px",
                  borderRadius:
                    "12px",
                  cursor: "pointer",
                }}
              >
                📄 Descargar PDF
              </button>
            </div>
          </div>
        </section>
      )}

      {/* COMO FUNCIONA */}

      <section
        style={{
          maxWidth: "1100px",
          margin: "80px auto",
          padding: "0 20px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          Cómo funciona
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
          }}
        >
          {[
            "Describe el trabajo",
            "Genera el presupuesto",
            "Descarga el PDF",
            "Envíalo al cliente",
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background:
                  "white",
                padding: "25px",
                borderRadius:
                  "16px",
                textAlign:
                  "center",
              }}
            >
              <h3>
                {i + 1}
              </h3>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}