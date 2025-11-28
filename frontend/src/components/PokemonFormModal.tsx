import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import type { CreatePokemonPayload } from "../types/pokemon";

type PokemonFormModalProps = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (values: CreatePokemonPayload) => Promise<void> | void;
    isSubmitting: boolean;
    error?: string;
};

const initialFormValues: CreatePokemonPayload = {
    name: "",
    number: 0,
    weight: 0,
    height: 0,
    health: 0,
    url: "",
};

type FieldConfig = {
    name: keyof CreatePokemonPayload;
    label: string;
    type?: "text" | "number";
    min?: number;
    placeholder?: string;
};

const fieldConfigs: FieldConfig[] = [
    { name: "name", label: "Nombre", placeholder: "Ej: pikachu" },
    { name: "number", label: "Número", type: "number", min: 1 },
    { name: "weight", label: "Peso", type: "number", min: 0 },
    { name: "height", label: "Altura", type: "number", min: 0 },
    { name: "health", label: "Salud", type: "number", min: 0 },
    { name: "url", label: "Imagen (URL)", placeholder: "https://..." },
];

const numericFields = new Set(
    fieldConfigs.filter((field) => field.type === "number").map((field) => field.name)
);

const PokemonFormModal = ({
    isOpen,
    onClose,
    onSubmit,
    isSubmitting,
    error,
}: PokemonFormModalProps) => {
    const [formValues, setFormValues] = useState<CreatePokemonPayload>(
        initialFormValues
    );

    useEffect(() => {
        if (isOpen) {
            setFormValues(initialFormValues);
        }
    }, [isOpen]);

    const inputValues = useMemo(() => {
        const values: Record<string, string | number> = {};
        fieldConfigs.forEach(({ name, type }) => {
            const fieldValue = formValues[name];
            values[name] =
                type === "number" && typeof fieldValue === "number" && fieldValue === 0
                    ? ""
                    : fieldValue;
        });
        return values;
    }, [formValues]);

    if (!isOpen) {
        return null;
    }

    const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
        const { name, value } = event.target;
        setFormValues((prev) => ({
            ...prev,
            [name]:
                numericFields.has(name as keyof CreatePokemonPayload) && value !== ""
                    ? Number(value)
                    : value,
        }));
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        await onSubmit(formValues);
    };

    return (
        <>
            <div className="shadow" onClick={onClose}></div>
            <div className="modal">
                <button className="close_modal" onClick={onClose} type="button">
                    ×
                </button>
                <h3>Registrar nuevo Pokémon</h3>
                <form onSubmit={handleSubmit}>
                    {fieldConfigs.map(({ name, label, type = "text", min, placeholder }) => (
                        <label key={name}>
                            {label}
                            <input
                                name={name}
                                type={type}
                                min={min}
                                value={inputValues[name]}
                                onChange={handleChange}
                                required
                                placeholder={placeholder}
                            />
                        </label>
                    ))}
                    <div className="btn_container">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Cancelar
                        </button>
                        <button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Guardando..." : "Guardar"}
                        </button>
                    </div>
                    {error && <p className="feedback error">{error}</p>}
                </form>
            </div>
        </>
    );
};

export default PokemonFormModal;

