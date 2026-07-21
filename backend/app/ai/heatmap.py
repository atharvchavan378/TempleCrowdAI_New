import random


def generate_heatmap():
    areas = [
        "Main Gate",
        "Darshan Queue",
        "Parking",
        "Prasad Counter",
        "Washroom",
        "Cloak Room",
        "Temple Exit"
    ]

    result = []

    for area in areas:
        crowd = random.randint(5, 100)

        if crowd >= 80:
            status = "Very High"
            color = "Red"
        elif crowd >= 60:
            status = "High"
            color = "Orange"
        elif crowd >= 30:
            status = "Medium"
            color = "Yellow"
        else:
            status = "Low"
            color = "Green"

        result.append(
            {
                "location": area,
                "crowd": crowd,
                "status": status,
                "color": color,
            }
        )

    return {
        "temple": "Shree Siddhivinayak Temple",
        "areas": result,
    }