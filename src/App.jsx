import { useState } from "react";
import { jsPDF } from "jspdf";

export default function App() {
  const [cliente, setCliente] = useState("");
  const [tipoTrabajo, setTipoTrabajo] = useState("electricista");
  const [descripcion, setDescripcion] = useState("");
  const [presupuesto, setPresupuesto] = useState("");

  const precios = {
    electricista: 1200,
    fontanero: 900,
    pintor: 700,
    carpintero: 1100,
  };

  const generarPresupuesto = () => {
    const subtotal = precios[tipoTrabajo];
    const iva = subtotal * 0.21;
    const total = subtotal + iva;

    const numeroPresupuesto =
      "PRES-" + Math.floor(Math.random() * 10000);

    const fecha = new Date().toLocaleDateString("es-ES");

    setPresupuesto(`
PRESUPUESTO PROFESIONAL

EMPRESA:
PresupuestIA Solutions
NIF: B12345678
Email: info@presupuestia.com

Número: ${numeroPresupuesto}

Fecha: ${fecha}

Cliente: ${cliente}

Especialidad:
${tipoTrabajo}

Trabajo solicitado:
${descripcion}

Materiales previstos:
• Material principal
• Material auxiliar

Mano de obra estimada:
8 horas

Subtotal: ${subtotal.toFixed(2)}€
IVA: ${iva.toFixed(2)}€
TOTAL: ${total.toFixed(2)}€
`);
  };

  const copiarPresupuesto = () => {
    navigator.clipboard.writeText(presupuesto);
    alert("Presupuesto copiado al portapapeles");
  };

  const descargarPDF = () => {
    if (!presupuesto) {
      alert("Primero genera un presupuesto");
      return;
    }

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("PRESUPUESTIA", 20, 20);

    doc.setFontSize(11);

    const lineas = doc.splitTextToSize(presupuesto, 170);

    doc.text(lineas, 20, 35);

    doc.save(`presupuesto-${cliente || "cliente"}.pdf`);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "white",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#2563eb",
          }}
        >
          PresupuestIA
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Genera presupuestos profesionales en segundos
        </p>

        <input
          type="text"
          placeholder="Nombre del cliente"
          value={cliente}
          onChange={(e) => setCliente(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            boxSizing: "border-box",
          }}
        />

        <select
          value={tipoTrabajo}
          onChange={(e) => setTipoTrabajo(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            boxSizing: "border-box",
          }}
        >
          <option value="electricista">Electricista</option>
          <option value="fontanero">Fontanero</option>
          <option value="pintor">Pintor</option>
          <option value="carpintero">Carpintero</option>
        </select>

        <textarea
          placeholder="Describe el trabajo..."
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          style={{
            width: "100%",
            height: "180px",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={generarPresupuesto}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "15px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Generar presupuesto
        </button>

        {presupuesto && (
          <div
            style={{
              marginTop: "30px",
              background: "#f8fafc",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <pre
              style={{
                whiteSpace: "pre-wrap",
                margin: 0,
              }}
            >
              {presupuesto}
            </pre>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "15px",
              }}
            >
              <button
                onClick={copiarPresupuesto}
                style={{
                  padding: "12px 20px",
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Copiar presupuesto
              </button>

              <button
                onClick={descargarPDF}
                style={{
                  padding: "12px 20px",
                  background: "#dc2626",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Descargar PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}