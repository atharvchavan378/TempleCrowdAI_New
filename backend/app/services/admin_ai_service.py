from app.services.daily_forecast_service import forecast


def admin_decision():

    today = forecast()[0]

    crowd = today["predicted_crowd"]
    parking = today["parking_percent"]

    if crowd > 50000:
        risk = "High"
        volunteers = 60
        gates = 4
        medical = "Required"

    elif crowd > 20000:
        risk = "Medium"
        volunteers = 30
        gates = 2
        medical = "Standby"

    else:
        risk = "Low"
        volunteers = 10
        gates = 1
        medical = "Not Required"

    return {
        "crowd_risk": risk,
        "volunteers_required": volunteers,
        "open_gates": gates,
        "parking_status": f"{100-parking}% Available",
        "medical_team": medical,
        "announcement": f"{risk} crowd expected today."
    }