package com.api.task_manager.exception;

import com.api.task_manager.dto.response.ErrorResponseDTO;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import java.nio.file.AccessDeniedException;
import java.util.List;
import java.util.stream.Collectors;

@ControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    @ExceptionHandler( value = {
            Exception.class,
            NullPointerException.class,
            IllegalArgumentException.class,
            IllegalStateException.class,
            UnsupportedOperationException.class,
            NoSuchMethodException.class,
            NoSuchFieldException.class,
            NoSuchFieldError.class,
            NoClassDefFoundError.class,
            ClassNotFoundException.class,
            ClassCastException.class,
            ArithmeticException.class,
            ArrayIndexOutOfBoundsException.class,
            ArrayStoreException.class,
            InterruptedException.class,
            InstantiationException.class,
            InternalError.class
    })
    protected ResponseEntity<Object> handleException(Exception ex) {
        List<String> errors = List.of(ex.getMessage());
        return buildResponseEntity(new ErrorResponseDTO(HttpStatus.BAD_REQUEST, ex.getMessage(), errors));
    }

    @ExceptionHandler(AccessDeniedException.class)
    protected ResponseEntity<Object> handleAccessDeniedException(AccessDeniedException ex) {
        List<String> errors = List.of(ex.getMessage());
        return buildResponseEntity(new ErrorResponseDTO(HttpStatus.FORBIDDEN, ex.getLocalizedMessage(), errors));
    }

    @ExceptionHandler(UsernameNotFoundException.class)
    protected ResponseEntity<Object> handleUsernameNotFoundException(UsernameNotFoundException ex) {
        List<String> errors = List.of(ex.getMessage());
        return buildResponseEntity(new ErrorResponseDTO(HttpStatus.NOT_FOUND, ex.getLocalizedMessage(), errors));
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    protected ResponseEntity<Object> handleDataIntegrityViolationException(DataIntegrityViolationException ex) {
        List<String> errors = List.of(ex.getMessage());
        String message = ex.getCause().getCause().getMessage();
        message = message.substring(message.lastIndexOf("Detail:"));
        return buildResponseEntity(new ErrorResponseDTO(HttpStatus.CONFLICT, message, errors));
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    protected ResponseEntity<Object> handleMethodArgumentTypeMismatch(MethodArgumentTypeMismatchException ex) {
        List<String> errors = List.of(ex.getName() + " should be of type " + ex.getRequiredType().getName());
        return buildResponseEntity(new ErrorResponseDTO(HttpStatus.BAD_REQUEST, ex.getLocalizedMessage(), errors));
    }

    @ExceptionHandler(BusinessException.class)
    protected ResponseEntity<Object> handleBusiness(BusinessException ex) {
        return buildResponseEntity(
                new ErrorResponseDTO(
                        HttpStatus.BAD_REQUEST,
                        ex.getMessage(),
                        List.of(ex.getMessage())
                )
        );
    }

    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex,
            HttpHeaders headers,
            HttpStatusCode status,
            WebRequest request
    ) {
        List<String> errors = ex.getBindingResult().getFieldErrors().stream()
                .map(error -> error.getField() + ": " + error.getDefaultMessage())
                .collect(Collectors.toList());

        ErrorResponseDTO apiError = new ErrorResponseDTO(HttpStatus.BAD_REQUEST, "Errores de validación", errors);
        return buildResponseEntity(apiError);
    }

    private ResponseEntity<Object> buildResponseEntity(ErrorResponseDTO apiError) {
        return new ResponseEntity<>(apiError, apiError.getStatus());
    }
}
