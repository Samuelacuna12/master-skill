"""Servidor MCP mínimo que conecta Claude con la API de OpenAI (modelos GPT).

La clave se lee de la variable OPENAI_API_KEY o del archivo .env junto a este script.
Nota: la API NO da acceso al historial de chats de chatgpt.com.
"""
import os
from pathlib import Path

from mcp.server.mcpserver import MCPServer
from openai import OpenAI

HERE = Path(__file__).parent
env_file = HERE / ".env"
if env_file.exists():
    for line in env_file.read_text().splitlines():
        if "=" in line and not line.strip().startswith("#"):
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"'))

mcp = MCPServer("chatgpt")
_client = None


def client() -> OpenAI:
    global _client
    if _client is None:
        if not os.environ.get("OPENAI_API_KEY"):
            raise RuntimeError("Falta OPENAI_API_KEY: ponla en chatgpt-mcp/.env")
        _client = OpenAI()
    return _client


@mcp.tool()
def preguntar_a_chatgpt(mensaje: str, modelo: str = "gpt-5", instrucciones: str = "") -> str:
    """Envía un mensaje a un modelo de OpenAI y devuelve su respuesta."""
    kwargs = {"model": modelo, "input": mensaje}
    if instrucciones:
        kwargs["instructions"] = instrucciones
    return client().responses.create(**kwargs).output_text


@mcp.tool()
def listar_modelos() -> str:
    """Lista los modelos de OpenAI disponibles con tu clave."""
    return "\n".join(sorted(m.id for m in client().models.list()))


if __name__ == "__main__":
    mcp.run()
