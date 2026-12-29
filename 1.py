import random
import numpy as np
from sklearn.linear_model import LinearRegression


def generate_traffic_data():
    """
    Generate sample historical traffic data.
    In the real project, this will come from
    CCTV cameras and IoT sensors.
    """

    vehicle_counts = []

    for _ in range(20):
        vehicle_counts.append(random.randint(10, 100))

    return vehicle_counts


def predict_traffic(vehicle_counts):
    """
    Predict the next traffic level using
    a simple ML model.
    """

    X = np.arange(len(vehicle_counts)).reshape(-1, 1)
    y = np.array(vehicle_counts)

    model = LinearRegression()
    model.fit(X, y)

    next_time = np.array([[len(vehicle_counts)]])
    prediction = model.predict(next_time)[0]

    return max(0, round(prediction))


def calculate_density(vehicle_count):
    """
    Calculate traffic density.
    """

    if vehicle_count < 30:
        return "LOW"

    elif vehicle_count < 70:
        return "MEDIUM"

    else:
        return "HIGH"


def recommend_signal(density):
    """
    AI-based traffic signal recommendation.
    """

    if density == "LOW":
        return "Green Signal: 20 seconds"

    elif density == "MEDIUM":
        return "Green Signal: 40 seconds"

    else:
        return "Green Signal: 60 seconds"


def generate_ai_explanation(vehicle_count, prediction, density):
    """
    Generate a simple AI-style explanation.
    """

    if density == "HIGH":
        return (
            f"Traffic is currently HIGH with {vehicle_count} vehicles. "
            f"The system predicts approximately {prediction} vehicles next. "
            "The AI recommends increasing green-signal duration."
        )

    elif density == "MEDIUM":
        return (
            f"Traffic is currently MEDIUM with {vehicle_count} vehicles. "
            f"Approximately {prediction} vehicles are predicted next. "
            "Normal signal optimization is recommended."
        )

    else:
        return (
            f"Traffic is currently LOW with {vehicle_count} vehicles. "
            f"Approximately {prediction} vehicles are predicted next. "
            "Normal signal timing is sufficient."
        )
