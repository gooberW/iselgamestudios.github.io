import { CircleHelp } from "@coolicons/react";
import Icon from "./Icon";

export default function InfoIcon({ message }: { message: string }) {
    return (
        <span className="help-icon-wrapper" tabIndex={0}>
            <Icon icon={CircleHelp} size={24} className="help-icon" />
            <div className="tooltip">
                <p>{message}</p>
            </div>
        </span>
    );
}