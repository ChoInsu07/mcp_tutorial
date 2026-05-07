from mcp.server.fastmcp import FastMCP

mcp = FastMCP("tutorial")

@mcp.tool()
def add(a: int, b: int) -> int:
    """두 숫자를 더하는 함수"""
    return a + b

if __name__ == "__main__":
    mcp.run()

