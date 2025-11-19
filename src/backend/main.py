from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import math
import random
from datetime import datetime

app = FastAPI(title="AI Route Optimizer API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Waypoint(BaseModel):
    id: int
    lat: float
    lng: float
    name: str

class RoutePreferences(BaseModel):
    avoidHighways: bool = False
    avoidTolls: bool = False
    preferScenicRoutes: bool = False
    optimizeFor: str = "distance"

class OptimizeRequest(BaseModel):
    waypoints: List[Waypoint]
    algorithm: str = "genetic"
    preferences: RoutePreferences

class OptimizeResponse(BaseModel):
    path: List[List[float]]
    totalDistance: float
    totalDuration: float
    fuelEstimate: Optional[float]
    costEstimate: Optional[float]
    waypointOrder: List[int]
    improvement: float
    computationTime: float

def calculate_distance(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    """Calculate distance between two points using Haversine formula (in meters)"""
    R = 6371000  # Earth's radius in meters
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lng2 - lng1)

    a = math.sin(delta_phi/2)**2 + math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))

    return R * c

def calculate_route_distance(waypoints: List[Waypoint], order: List[int]) -> float:
    """Calculate total distance for a given waypoint order"""
    total = 0.0
    for i in range(len(order) - 1):
        wp1 = waypoints[order[i]]
        wp2 = waypoints[order[i + 1]]
        total += calculate_distance(wp1.lat, wp1.lng, wp2.lat, wp2.lng)
    return total

def nearest_neighbor_algorithm(waypoints: List[Waypoint]) -> List[int]:
    """Nearest neighbor heuristic for TSP"""
    n = len(waypoints)
    unvisited = set(range(n))
    current = 0
    route = [current]
    unvisited.remove(current)

    while unvisited:
        nearest = min(unvisited, key=lambda x: calculate_distance(
            waypoints[current].lat, waypoints[current].lng,
            waypoints[x].lat, waypoints[x].lng
        ))
        route.append(nearest)
        unvisited.remove(nearest)
        current = nearest

    return route

def genetic_algorithm(waypoints: List[Waypoint], generations: int = 100, population_size: int = 50) -> List[int]:
    """Genetic algorithm for route optimization"""
    n = len(waypoints)

    # Initialize population
    population = []
    for _ in range(population_size):
        route = list(range(n))
        random.shuffle(route)
        population.append(route)

    def fitness(route):
        return 1.0 / (calculate_route_distance(waypoints, route) + 1)

    def crossover(parent1, parent2):
        size = len(parent1)
        start, end = sorted(random.sample(range(size), 2))
        child = [-1] * size
        child[start:end] = parent1[start:end]

        pointer = 0
        for gene in parent2:
            if gene not in child:
                while child[pointer] != -1:
                    pointer += 1
                child[pointer] = gene
        return child

    def mutate(route, mutation_rate=0.1):
        if random.random() < mutation_rate:
            i, j = random.sample(range(len(route)), 2)
            route[i], route[j] = route[j], route[i]
        return route

    # Evolution
    for generation in range(generations):
        population = sorted(population, key=fitness, reverse=True)

        # Keep best 20%
        new_population = population[:population_size // 5]

        # Generate offspring
        while len(new_population) < population_size:
            parent1, parent2 = random.sample(population[:population_size // 2], 2)
            child = crossover(parent1, parent2)
            child = mutate(child)
            new_population.append(child)

        population = new_population

    return max(population, key=fitness)

def simulated_annealing(waypoints: List[Waypoint], initial_temp: float = 1000, cooling_rate: float = 0.995) -> List[int]:
    """Simulated annealing algorithm"""
    n = len(waypoints)
    current_route = list(range(n))
    random.shuffle(current_route)
    current_distance = calculate_route_distance(waypoints, current_route)

    best_route = current_route.copy()
    best_distance = current_distance

    temperature = initial_temp

    while temperature > 1:
        # Generate neighbor solution
        new_route = current_route.copy()
        i, j = random.sample(range(n), 2)
        new_route[i], new_route[j] = new_route[j], new_route[i]

        new_distance = calculate_route_distance(waypoints, new_route)

        # Accept or reject
        if new_distance < current_distance or random.random() < math.exp((current_distance - new_distance) / temperature):
            current_route = new_route
            current_distance = new_distance

            if current_distance < best_distance:
                best_route = current_route.copy()
                best_distance = current_distance

        temperature *= cooling_rate

    return best_route

def ant_colony_optimization(waypoints: List[Waypoint], num_ants: int = 20, iterations: int = 50) -> List[int]:
    """Ant Colony Optimization algorithm"""
    n = len(waypoints)
    pheromones = [[1.0 for _ in range(n)] for _ in range(n)]
    best_route = None
    best_distance = float('inf')

    alpha = 1.0  # Pheromone importance
    beta = 2.0   # Distance importance
    evaporation = 0.5

    for iteration in range(iterations):
        routes = []
        distances = []

        for ant in range(num_ants):
            route = [0]
            unvisited = set(range(1, n))

            while unvisited:
                current = route[-1]
                probabilities = []

                for next_city in unvisited:
                    pheromone = pheromones[current][next_city] ** alpha
                    distance = calculate_distance(
                        waypoints[current].lat, waypoints[current].lng,
                        waypoints[next_city].lat, waypoints[next_city].lng
                    )
                    heuristic = (1.0 / (distance + 1)) ** beta
                    probabilities.append((next_city, pheromone * heuristic))

                total = sum(p[1] for p in probabilities)
                probabilities = [(city, prob / total) for city, prob in probabilities]

                # Select next city
                rand = random.random()
                cumulative = 0
                next_city = probabilities[0][0]
                for city, prob in probabilities:
                    cumulative += prob
                    if rand <= cumulative:
                        next_city = city
                        break

                route.append(next_city)
                unvisited.remove(next_city)

            distance = calculate_route_distance(waypoints, route)
            routes.append(route)
            distances.append(distance)

            if distance < best_distance:
                best_distance = distance
                best_route = route.copy()

        # Update pheromones
        for i in range(n):
            for j in range(n):
                pheromones[i][j] *= (1 - evaporation)

        for route, distance in zip(routes, distances):
            deposit = 1.0 / distance
            for i in range(len(route) - 1):
                pheromones[route[i]][route[i + 1]] += deposit

    return best_route

def generate_route_path(waypoints: List[Waypoint], order: List[int]) -> List[List[float]]:
    """Generate interpolated path between waypoints"""
    path = []
    for i in range(len(order)):
        wp = waypoints[order[i]]
        path.append([wp.lat, wp.lng])

        # Add intermediate points for smoother line
        if i < len(order) - 1:
            wp_next = waypoints[order[i + 1]]
            for t in [0.25, 0.5, 0.75]:
                lat = wp.lat + t * (wp_next.lat - wp.lat)
                lng = wp.lng + t * (wp_next.lng - wp.lng)
                path.append([lat, lng])

    return path

@app.get("/")
async def root():
    return {"message": "AI Route Optimizer API", "version": "1.0.0", "status": "running"}

@app.post("/api/optimize", response_model=OptimizeResponse)
async def optimize_route(request: OptimizeRequest):
    try:
        start_time = datetime.now()

        waypoints = request.waypoints
        if len(waypoints) < 2:
            raise HTTPException(status_code=400, detail="At least 2 waypoints required")

        # Calculate initial (greedy) distance for comparison
        initial_order = list(range(len(waypoints)))
        initial_distance = calculate_route_distance(waypoints, initial_order)

        # Select algorithm
        if request.algorithm == "genetic":
            optimized_order = genetic_algorithm(waypoints)
        elif request.algorithm == "nearest_neighbor":
            optimized_order = nearest_neighbor_algorithm(waypoints)
        elif request.algorithm == "simulated_annealing":
            optimized_order = simulated_annealing(waypoints)
        elif request.algorithm == "ant_colony":
            optimized_order = ant_colony_optimization(waypoints)
        else:
            raise HTTPException(status_code=400, detail="Invalid algorithm")

        # Calculate optimized distance
        optimized_distance = calculate_route_distance(waypoints, optimized_order)

        # Generate path
        path = generate_route_path(waypoints, optimized_order)

        # Calculate improvement
        improvement = ((initial_distance - optimized_distance) / initial_distance) * 100

        # Estimate duration (assuming average speed of 50 km/h)
        duration_seconds = (optimized_distance / 1000) / 50 * 3600

        # Estimate fuel consumption (assuming 8L/100km)
        fuel_estimate = (optimized_distance / 1000) * 0.08

        # Estimate cost (assuming $1.50/L)
        cost_estimate = fuel_estimate * 1.50

        # Apply preferences modifiers
        if request.preferences.avoidHighways:
            duration_seconds *= 1.15
            fuel_estimate *= 0.95
        if request.preferences.preferScenicRoutes:
            duration_seconds *= 1.25
            optimized_distance *= 1.1

        computation_time = (datetime.now() - start_time).total_seconds()

        return OptimizeResponse(
            path=path,
            totalDistance=optimized_distance,
            totalDuration=duration_seconds,
            fuelEstimate=fuel_estimate,
            costEstimate=cost_estimate,
            waypointOrder=optimized_order,
            improvement=improvement,
            computationTime=computation_time
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
