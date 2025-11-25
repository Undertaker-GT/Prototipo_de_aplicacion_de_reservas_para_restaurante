import graphviz

class Nodo:
    def __init__(self, x, y, valor):
        self.x = x
        self.y = y
        self.valor = valor
        self.derecha = None
        self.izquierda = None
        self.arriba = None
        self.abajo = None

class MatrizOrtogonal:
    def __init__(self):
        self.cabeza = Nodo(-1, -1, "HEAD")
        self.filas = {}
        self.columnas = {}
        self.nodo_w = None  # Nodo especial W
        
    def insertar(self, x, y, valor):
        nuevo = Nodo(x, y, valor)
        
        # Insertar en fila
        if x not in self.filas:
            self.filas[x] = Nodo(x, -1, f"F{x}")
            self.filas[x].derecha = nuevo
            nuevo.izquierda = self.filas[x]
        else:
            actual = self.filas[x]
            while actual.derecha is not None and actual.derecha.y < y:
                actual = actual.derecha
            nuevo.derecha = actual.derecha
            if actual.derecha is not None:
                actual.derecha.izquierda = nuevo
            actual.derecha = nuevo
            nuevo.izquierda = actual
        
        # Insertar en columna
        if y not in self.columnas:
            self.columnas[y] = Nodo(-1, y, f"C{y}")
            self.columnas[y].abajo = nuevo
            nuevo.arriba = self.columnas[y]
        else:
            actual = self.columnas[y]
            while actual.abajo is not None and actual.abajo.x < x:
                actual = actual.abajo
            nuevo.abajo = actual.abajo
            if actual.abajo is not None:
                actual.abajo.arriba = nuevo
            actual.abajo = nuevo
            nuevo.arriba = actual
        
        # Si es el nodo Z (intersección de X y Y)
        if x == 'X' and y == 'Y':
            # Conectar W a Z si existe
            if self.nodo_w is not None:
                nuevo.derecha = self.nodo_w
                self.nodo_w.izquierda = nuevo
    
    def insertar_w(self, valor):
        """Inserta el nodo W conectado a Z"""
        if ('X' in self.filas and 'Y' in self.columnas and
            self.buscar('X', 'Y') is not None):
            self.nodo_w = Nodo('W', 'W', valor)
            z = self.buscar('X', 'Y')
            z.derecha = self.nodo_w
            self.nodo_w.izquierda = z
            return True
        else:
            print("Primero debe existir el nodo Z (intersección de X y Y)")
            return False
    
    def buscar(self, x, y):
        if x in self.filas:
            actual = self.filas[x]
            while actual is not None:
                if actual.y == y:
                    return actual
                actual = actual.derecha
        return None
    
    def eliminar(self, x, y):
        nodo = self.buscar(x, y)
        if nodo is None:
            return False
        
        # Reorganizar punteros en fila
        if nodo.izquierda is not None:
            nodo.izquierda.derecha = nodo.derecha
        if nodo.derecha is not None:
            nodo.derecha.izquierda = nodo.izquierda
        
        # Reorganizar punteros en columna
        if nodo.arriba is not None:
            nodo.arriba.abajo = nodo.abajo
        if nodo.abajo is not None:
            nodo.abajo.arriba = nodo.arriba
        
        # Si es el nodo Z, desconectar W
        if x == 'X' and y == 'Y' and self.nodo_w is not None:
            self.nodo_w.izquierda = None
        
        # Si es el nodo W, desconectarlo de Z
        if nodo == self.nodo_w:
            z = self.buscar('X', 'Y')
            if z is not None:
                z.derecha = None
            self.nodo_w = None
        
        return True
    
    def modificar(self, x, y, nuevo_valor):
        nodo = self.buscar(x, y)
        if nodo is not None:
            nodo.valor = nuevo_valor
            return True
        return False
    
    def graficar(self, filename='matriz'):
        dot = graphviz.Digraph()
        dot.attr(rankdir='TB')
        
        # Agregar nodos X (horizontales)
        if 'X' in self.filas:
            dot.node('X', 'X (Fila)', shape='box', style='filled', fillcolor='lightblue')
            actual = self.filas['X'].derecha
            while actual is not None:
                dot.node(f"{actual.x},{actual.y}", f"{actual.valor}", shape='ellipse')
                if actual.derecha is not None:
                    dot.edge(f"{actual.x},{actual.y}", f"{actual.derecha.x},{actual.derecha.y}", style='dashed')
                actual = actual.derecha
        
        # Agregar nodos Y (verticales)
        if 'Y' in self.columnas:
            dot.node('Y', 'Y (Columna)', shape='box', style='filled', fillcolor='lightgreen')
            actual = self.columnas['Y'].abajo
            while actual is not None:
                if f"{actual.x},{actual.y}" not in dot.body:
                    dot.node(f"{actual.x},{actual.y}", f"{actual.valor}", shape='ellipse')
                if actual.abajo is not None:
                    dot.edge(f"{actual.x},{actual.y}", f"{actual.abajo.x},{actual.abajo.y}", style='dotted')
                actual = actual.abajo
        
        # Agregar nodo Z (intersección X,Y)
        z = self.buscar('X', 'Y')
        if z is not None:
            dot.node(f"{z.x},{z.y}", f"Z: {z.valor}", shape='doublecircle', color='red')
        
        # Agregar nodo W si existe
        if self.nodo_w is not None:
            dot.node('W', f"W: {self.nodo_w.valor}", shape='hexagon', color='purple')
            if z is not None:
                dot.edge(f"{z.x},{z.y}", 'W', color='purple', penwidth='2')
        
        # Agregar relaciones de punteros
        for x, fila in self.filas.items():
            actual = fila.derecha
            while actual is not None:
                if actual.derecha is not None:
                    dot.edge(f"{actual.x},{actual.y}", f"{actual.derecha.x},{actual.derecha.y}", color='blue')
                if actual.abajo is not None:
                    dot.edge(f"{actual.x},{actual.y}", f"{actual.abajo.x},{actual.abajo.y}", color='green')
                actual = actual.derecha
        
        # Guardar y mostrar el gráfico
        dot.render(filename, format='png', view=True)
        return dot

def mostrar_menu():
    print("\n--- MENÚ MATRIZ ORTOGONAL ---")
    print("1. Insertar nodo X (horizontal)")
    print("2. Insertar nodo Y (vertical)")
    print("3. Insertar nodo Z (intersección X,Y)")
    print("4. Insertar nodo W (conectado a Z)")
    print("5. Eliminar nodo")
    print("6. Modificar valor de nodo")
    print("7. Graficar matriz")
    print("8. Salir")
    return input("Seleccione una opción: ")

def main():
    matriz = MatrizOrtogonal()
    
    while True:
        opcion = mostrar_menu()
        
        if opcion == '1':
            valor = input("Ingrese el valor para el nodo X: ")
            matriz.insertar('X', 'X', valor)
            print(f"Nodo X insertado con valor: {valor}")
        
        elif opcion == '2':
            valor = input("Ingrese el valor para el nodo Y: ")
            matriz.insertar('Y', 'Y', valor)
            print(f"Nodo Y insertado con valor: {valor}")
        
        elif opcion == '3':
            valor = input("Ingrese el valor para el nodo Z (intersección X,Y): ")
            matriz.insertar('X', 'Y', valor)
            print(f"Nodo Z insertado con valor: {valor}")
        
        elif opcion == '4':
            valor = input("Ingrese el valor para el nodo W: ")
            if matriz.insertar_w(valor):
                print(f"Nodo W insertado con valor: {valor}")
        
        elif opcion == '5':
            print("\nTipos de nodos para eliminar:")
            print("1. Nodo X")
            print("2. Nodo Y")
            print("3. Nodo Z (X,Y)")
            print("4. Nodo W")
            tipo = input("Seleccione el tipo de nodo a eliminar: ")
            
            if tipo == '1':
                if matriz.eliminar('X', 'X'):
                    print("Nodo X eliminado")
                else:
                    print("No se encontró el nodo X")
            elif tipo == '2':
                if matriz.eliminar('Y', 'Y'):
                    print("Nodo Y eliminado")
                else:
                    print("No se encontró el nodo Y")
            elif tipo == '3':
                if matriz.eliminar('X', 'Y'):
                    print("Nodo Z eliminado")
                else:
                    print("No se encontró el nodo Z")
            elif tipo == '4':
                if matriz.nodo_w is not None:
                    matriz.eliminar('W', 'W')
                    print("Nodo W eliminado")
                else:
                    print("No se encontró el nodo W")
            else:
                print("Opción no válida")
        
        elif opcion == '6':
            print("\nTipos de nodos para modificar:")
            print("1. Nodo X")
            print("2. Nodo Y")
            print("3. Nodo Z (X,Y)")
            print("4. Nodo W")
            tipo = input("Seleccione el tipo de nodo a modificar: ")
            valor = input("Ingrese el nuevo valor: ")
            
            if tipo == '1':
                if matriz.modificar('X', 'X', valor):
                    print(f"Nodo X modificado con valor: {valor}")
                else:
                    print("No se encontró el nodo X")
            elif tipo == '2':
                if matriz.modificar('Y', 'Y', valor):
                    print(f"Nodo Y modificado con valor: {valor}")
                else:
                    print("No se encontró el nodo Y")
            elif tipo == '3':
                if matriz.modificar('X', 'Y', valor):
                    print(f"Nodo Z modificado con valor: {valor}")
                else:
                    print("No se encontró el nodo Z")
            elif tipo == '4':
                if matriz.nodo_w is not None:
                    matriz.nodo_w.valor = valor
                    print(f"Nodo W modificado con valor: {valor}")
                else:
                    print("No se encontró el nodo W")
            else:
                print("Opción no válida")
        
        elif opcion == '7':
            print("Generando gráfico...")
            matriz.graficar()
            print("Gráfico generado y mostrado")
        
        elif opcion == '8':
            print("Saliendo del programa...")
            break
        
        else:
            print("Opción no válida. Intente nuevamente.")

if __name__ == "__main__":
    main()