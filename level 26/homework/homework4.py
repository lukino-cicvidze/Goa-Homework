def get_result_type(expression):
    try:
        result = eval(expression) 
        return type(result).__name__
    except Exception as e:
        return f"Error: {e}"
